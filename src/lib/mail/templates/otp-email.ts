import { envConfig } from "@/lib/config/env";
import type { OtpPurpose } from "@/lib/db/models/otp.model";
import { getMailTransporter } from "@/lib/mail/transporter";

export async function sendOtpEmail({
  to,
  name,
  otpCode,
  purpose,
}: {
  to: string;
  name?: string;
  otpCode: string;
  purpose: OtpPurpose;
}): Promise<void> {
  const appName = envConfig.appName;
  const expiryMinutes = envConfig.otp.expiryMinutes;
  const isRegister = purpose === "register";

  const subject = isRegister
    ? `[${appName}] Mã OTP xác nhận đăng ký tài khoản: ${otpCode}`
    : `[${appName}] Mã OTP đặt lại mật khẩu: ${otpCode}`;

  const headline = isRegister
    ? "Xác nhận đăng ký không gian vận hành"
    : "Yêu cầu đặt lại mật khẩu truy cập";

  const intro = isRegister
    ? `Chào ${name || "bạn"}, hãy nhập mã OTP gồm chữ và số dưới đây để kích hoạt tài khoản ${appName} của bạn.`
    : `Chào ${name || "bạn"}, chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản ${appName}. Nhập mã OTP dưới đây để tạo mật khẩu mới.`;

  const html = `
    <div style="background:#E5E3DC;padding:32px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1E201F;">
      <div style="max-width:520px;margin:0 auto;background:#DEDBD3;border:1px solid rgba(30,32,31,0.14);border-radius:20px;overflow:hidden;">
        <div style="background:#2A2D2B;padding:20px 24px;color:#ECEAE4;">
          <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#C95B34;font-weight:700;">
            ${appName} — Vận hành hệ thống của bạn
          </div>
          <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#ECEAE4;">
            ${headline}
          </h1>
        </div>
        <div style="padding:24px;">
          <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#383B38;">
            ${intro}
          </p>
          <div style="background:#2A2D2B;border-radius:14px;padding:18px;text-align:center;">
            <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#B6B9B4;margin-bottom:6px;">
              Mã xác thực OTP (chữ &amp; số)
            </div>
            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:30px;font-weight:700;letter-spacing:0.24em;color:#ECEAE4;">
              ${otpCode}
            </div>
          </div>
          <p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:#555855;">
            Mã OTP có hiệu lực trong <strong>${expiryMinutes} phút</strong> và chỉ dùng được một lần. Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.
          </p>
        </div>
      </div>
    </div>
  `;

  const text = `${appName} - ${headline}\n\n${intro}\n\nMã OTP: ${otpCode}\nHiệu lực: ${expiryMinutes} phút.`;

  const transporter = getMailTransporter();
  await transporter.sendMail({
    from: `"${appName} Systems" <${envConfig.smtp.fromEmail}>`,
    to,
    subject,
    text,
    html,
  });
}
