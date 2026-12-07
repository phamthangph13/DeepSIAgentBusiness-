function requireEnv(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function readIntEnv(key: string, fallback: number): number {
  const raw = process.env[key]?.trim();
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export const envConfig = {
  get appName(): string {
    return process.env.APP_NAME?.trim() || "DeepSI";
  },
  get authSecret(): string {
    return requireEnv("AUTH_SECRET");
  },
  get mongoUri(): string {
    return requireEnv("MONGODB_URI");
  },
  get smtp() {
    const port = readIntEnv("SMTP_PORT", 587);
    return {
      host: requireEnv("SMTP_HOST"),
      port,
      secure: port === 465,
      user: requireEnv("SMTP_USERNAME"),
      pass: requireEnv("SMTP_PASSWORD"),
      fromEmail: requireEnv("SMTP_FROM_EMAIL"),
    };
  },
  get otp() {
    return {
      length: Math.max(6, readIntEnv("OTP_LENGTH", 6)),
      expiryMinutes: readIntEnv("OTP_EXPIRY_MINUTES", 10),
      resendCooldownSeconds: readIntEnv("OTP_RESEND_COOLDOWN_SECONDS", 60),
      maxAttempts: readIntEnv("OTP_MAX_ATTEMPTS", 5),
    };
  },
};
