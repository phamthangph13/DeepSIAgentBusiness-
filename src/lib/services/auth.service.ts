import { envConfig } from "@/lib/config/env";
import { connectToDatabase } from "@/lib/db/mongodb";
import { OtpTokenModel, OtpPurpose } from "@/lib/db/models/otp.model";
import { UserModel } from "@/lib/db/models/user.model";
import { sendOtpEmail } from "@/lib/mail/templates/otp-email";
import {
  generateAlphanumericOtp,
  hashOtpCode,
  verifyOtpHash,
} from "@/lib/security/otp";
import { hashPassword, verifyPassword } from "@/lib/security/password";

export class AuthServiceError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 400, code = "BAD_REQUEST") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function issueAndSendOtp({
  email,
  name,
  purpose,
  enforceCooldown = true,
}: {
  email: string;
  name?: string;
  purpose: OtpPurpose;
  enforceCooldown?: boolean;
}): Promise<{ cooldownSeconds: number; expiryMinutes: number }> {
  const normalizedEmail = email.toLowerCase().trim();
  const { length, expiryMinutes, resendCooldownSeconds } = envConfig.otp;

  if (enforceCooldown) {
    const existing = await OtpTokenModel.findOne({
      email: normalizedEmail,
      purpose,
    });
    if (existing && !existing.consumedAt) {
      const elapsedSec = Math.floor(
        (Date.now() - existing.lastSentAt.getTime()) / 1000
      );
      if (elapsedSec < resendCooldownSeconds) {
        const remaining = resendCooldownSeconds - elapsedSec;
        throw new AuthServiceError(
          `Vui lòng chờ ${remaining} giây trước khi yêu cầu gửi lại mã OTP.`,
          429,
          "OTP_COOLDOWN"
        );
      }
    }
  }

  const otpCode = generateAlphanumericOtp(length);
  const codeHash = hashOtpCode(otpCode, normalizedEmail, purpose);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + expiryMinutes * 60 * 1000);

  await OtpTokenModel.findOneAndUpdate(
    { email: normalizedEmail, purpose },
    {
      $set: {
        codeHash,
        expiresAt,
        lastSentAt: now,
        attempts: 0,
        consumedAt: null,
      },
    },
    { upsert: true, new: true }
  );

  await sendOtpEmail({
    to: normalizedEmail,
    name,
    otpCode,
    purpose,
  });

  return {
    cooldownSeconds: resendCooldownSeconds,
    expiryMinutes,
  };
}

async function validateAndConsumeOtp({
  email,
  purpose,
  otpCode,
}: {
  email: string;
  purpose: OtpPurpose;
  otpCode: string;
}): Promise<void> {
  const normalizedEmail = email.toLowerCase().trim();
  const token = await OtpTokenModel.findOne({
    email: normalizedEmail,
    purpose,
  });

  if (!token || token.consumedAt) {
    throw new AuthServiceError(
      "Mã OTP không tồn tại hoặc đã được sử dụng. Vui lòng yêu cầu mã mới.",
      400,
      "OTP_INVALID"
    );
  }

  if (token.expiresAt.getTime() < Date.now()) {
    throw new AuthServiceError(
      "Mã OTP đã hết hạn. Vui lòng bấm gửi lại mã mới.",
      400,
      "OTP_EXPIRED"
    );
  }

  if (token.attempts >= envConfig.otp.maxAttempts) {
    throw new AuthServiceError(
      "Bạn đã nhập sai OTP quá số lần cho phép. Vui lòng yêu cầu gửi lại mã mới.",
      429,
      "OTP_MAX_ATTEMPTS"
    );
  }

  const matches = verifyOtpHash(
    otpCode,
    normalizedEmail,
    purpose,
    token.codeHash
  );
  if (!matches) {
    token.attempts += 1;
    await token.save();
    const remaining = Math.max(0, envConfig.otp.maxAttempts - token.attempts);
    throw new AuthServiceError(
      remaining > 0
        ? `Mã OTP chưa chính xác. Bạn còn ${remaining} lần thử.`
        : "Mã OTP đã bị khóa do nhập sai nhiều lần. Vui lòng yêu cầu mã mới.",
      400,
      "OTP_MISMATCH"
    );
  }

  token.consumedAt = new Date();
  await token.save();
}

export async function registerUserWithOtp({
  name,
  email,
  password,
  acceptedPolicy,
}: {
  name: string;
  email: string;
  password: string;
  acceptedPolicy: boolean;
}) {
  if (!acceptedPolicy) {
    throw new AuthServiceError(
      "Bạn cần đồng ý Điều khoản sử dụng & Chính sách bảo mật.",
      400,
      "POLICY_REQUIRED"
    );
  }

  await connectToDatabase();
  const normalizedEmail = email.toLowerCase().trim();
  const existing = await UserModel.findOne({ email: normalizedEmail });

  if (existing && existing.isVerified) {
    throw new AuthServiceError(
      "Email này đã được đăng ký và xác thực. Vui lòng đăng nhập.",
      409,
      "EMAIL_EXISTS"
    );
  }

  const passwordHash = await hashPassword(password);
  const now = new Date();

  if (existing && !existing.isVerified) {
    existing.name = name.trim();
    existing.passwordHash = passwordHash;
    existing.acceptedPolicyAt = now;
    await existing.save();
  } else {
    await UserModel.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      isVerified: false,
      acceptedPolicyAt: now,
      providers: ["credentials"],
    });
  }

  const meta = await issueAndSendOtp({
    email: normalizedEmail,
    name: name.trim(),
    purpose: "register",
    enforceCooldown: false,
  });

  return {
    email: normalizedEmail,
    ...meta,
  };
}

export async function verifyRegistrationOtp({
  email,
  otpCode,
}: {
  email: string;
  otpCode: string;
}) {
  await connectToDatabase();
  const normalizedEmail = email.toLowerCase().trim();

  const user = await UserModel.findOne({ email: normalizedEmail });
  if (!user) {
    throw new AuthServiceError(
      "Không tìm thấy tài khoản tương ứng với email này.",
      404,
      "USER_NOT_FOUND"
    );
  }

  if (user.isVerified) {
    return { email: normalizedEmail, alreadyVerified: true };
  }

  await validateAndConsumeOtp({
    email: normalizedEmail,
    purpose: "register",
    otpCode,
  });

  user.isVerified = true;
  user.verifiedAt = new Date();
  await user.save();

  return {
    email: normalizedEmail,
    alreadyVerified: false,
  };
}

export async function requestForgotPasswordOtp({ email }: { email: string }) {
  await connectToDatabase();
  const normalizedEmail = email.toLowerCase().trim();
  const user = await UserModel.findOne({ email: normalizedEmail });

  if (!user) {
    throw new AuthServiceError(
      "Email này chưa được đăng ký trên hệ thống DeepSI.",
      404,
      "USER_NOT_FOUND"
    );
  }

  const meta = await issueAndSendOtp({
    email: normalizedEmail,
    name: user.name,
    purpose: "reset-password",
    enforceCooldown: true,
  });

  return {
    email: normalizedEmail,
    ...meta,
  };
}

export async function resendOtpCode({
  email,
  purpose,
}: {
  email: string;
  purpose: OtpPurpose;
}) {
  await connectToDatabase();
  const normalizedEmail = email.toLowerCase().trim();
  const user = await UserModel.findOne({ email: normalizedEmail });

  if (!user) {
    throw new AuthServiceError(
      "Không tìm thấy tài khoản tương ứng với email này.",
      404,
      "USER_NOT_FOUND"
    );
  }

  if (purpose === "register" && user.isVerified) {
    throw new AuthServiceError(
      "Tài khoản đã được xác thực. Bạn có thể đăng nhập ngay.",
      400,
      "ALREADY_VERIFIED"
    );
  }

  const meta = await issueAndSendOtp({
    email: normalizedEmail,
    name: user.name,
    purpose,
    enforceCooldown: true,
  });

  return {
    email: normalizedEmail,
    ...meta,
  };
}

export async function resetPasswordWithOtp({
  email,
  otpCode,
  newPassword,
}: {
  email: string;
  otpCode: string;
  newPassword: string;
}) {
  await connectToDatabase();
  const normalizedEmail = email.toLowerCase().trim();
  const user = await UserModel.findOne({ email: normalizedEmail });

  if (!user) {
    throw new AuthServiceError(
      "Không tìm thấy tài khoản tương ứng với email này.",
      404,
      "USER_NOT_FOUND"
    );
  }

  await validateAndConsumeOtp({
    email: normalizedEmail,
    purpose: "reset-password",
    otpCode,
  });

  user.passwordHash = await hashPassword(newPassword);
  if (!user.isVerified) {
    user.isVerified = true;
    user.verifiedAt = new Date();
  }
  if (!user.providers.includes("credentials")) {
    user.providers.push("credentials");
  }
  await user.save();

  return {
    email: normalizedEmail,
  };
}

export async function authenticateWithCredentials({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  await connectToDatabase();
  const normalizedEmail = email.toLowerCase().trim();
  const user = await UserModel.findOne({ email: normalizedEmail });

  if (!user || !user.passwordHash) {
    return { ok: false as const, code: "INVALID_CREDENTIALS" };
  }

  const validPassword = await verifyPassword(password, user.passwordHash);
  if (!validPassword) {
    return { ok: false as const, code: "INVALID_CREDENTIALS" };
  }

  if (!user.isVerified) {
    return {
      ok: false as const,
      code: "UNVERIFIED_ACCOUNT",
      email: user.email,
    };
  }

  return {
    ok: true as const,
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
    },
  };
}
