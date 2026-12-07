"use client";

import { FormEvent, useEffect, useState } from "react";

export function ForgotResetForm({
  initialEmail,
  onResetComplete,
}: {
  initialEmail: string;
  onResetComplete: (email: string) => void;
}) {
  const [step, setStep] = useState<"request-otp" | "reset-password">(
    "request-otp"
  );
  const [email, setEmail] = useState(initialEmail);
  const [otpCode, setOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [cooldown, setCooldown] = useState(0);
  const [expiryMinutes, setExpiryMinutes] = useState(10);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function handleRequestOtp(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Vui lòng nhập địa chỉ email đã đăng ký.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể gửi mã OTP lúc này.");
        setSubmitting(false);
        return;
      }

      setCooldown(json.data?.cooldownSeconds ?? 60);
      setExpiryMinutes(json.data?.expiryMinutes ?? 10);
      setStatusMsg(json.message);
      setStep("reset-password");
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendOtp() {
    setErrorMsg(null);
    setStatusMsg(null);
    setResending(true);
    try {
      const response = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          purpose: "reset-password",
        }),
      });
      const json = await response.json();
      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Chưa thể gửi lại mã OTP.");
      } else {
        setStatusMsg(json.message);
        setCooldown(json.data?.cooldownSeconds ?? 60);
      }
    } catch {
      setErrorMsg("Lỗi kết nối khi gửi lại OTP.");
    } finally {
      setResending(false);
    }
  }

  async function handleResetPassword(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const cleanCode = otpCode.trim().toUpperCase();
    if (cleanCode.length < 4) {
      setErrorMsg("Vui lòng nhập mã OTP gồm chữ và số từ email.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("Mật khẩu mới cần tối thiểu 6 ký tự.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("Mật khẩu mới xác nhận chưa khớp.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otpCode: cleanCode,
          newPassword,
        }),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể đặt lại mật khẩu.");
        setSubmitting(false);
        return;
      }

      onResetComplete(email.trim());
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ. Vui lòng thử lại.");
      setSubmitting(false);
    }
  }

  if (step === "request-otp") {
    return (
      <form onSubmit={handleRequestOtp} className="mt-4 flex flex-col gap-3">
        <div>
          <label
            htmlFor="forgot-email"
            className="mb-1 block text-xs font-medium text-[#B6B9B4]"
          >
            Email tài khoản DeepSI
          </label>
          <input
            id="forgot-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ban@doanhnghiep.vn"
            className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] px-3.5 py-2 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
          />
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-[#E07B56]">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-tactile mt-1 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C95B34] px-5 py-3 text-sm font-semibold text-[#ECEAE4] hover:bg-[#B34D29] disabled:opacity-60"
        >
          <span>
            {submitting
              ? "Đang gửi mã OTP..."
              : "Gửi mã OTP đặt lại mật khẩu"}
          </span>
          <span aria-hidden="true">→</span>
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleResetPassword} className="mt-4 flex flex-col gap-3">
      <div className="rounded-2xl border border-[#3B7A75]/45 bg-[#363D3A] p-3.5 text-xs leading-relaxed text-[#ECEAE4]">
        Mã OTP chữ &amp; số (hiệu lực {expiryMinutes} phút) đã gửi tới{" "}
        <strong>{email}</strong>.
      </div>

      <div>
        <label
          htmlFor="reset-otp-input"
          className="mb-1 block text-xs font-medium text-[#B6B9B4]"
        >
          Mã OTP (chữ &amp; số)
        </label>
        <input
          id="reset-otp-input"
          type="text"
          value={otpCode}
          onChange={(e) =>
            setOtpCode(
              e.target.value
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, "")
                .slice(0, 10)
            )
          }
          placeholder="VD: K8M2P4"
          autoComplete="one-time-code"
          className="min-h-[46px] w-full rounded-xl border border-[rgba(236,234,228,0.2)] bg-[#363D3A] px-3.5 py-2 text-center font-mono-label text-lg font-bold tracking-[0.24em] text-[#ECEAE4] placeholder:text-xs placeholder:tracking-normal placeholder:font-normal placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reset-new-password"
            className="mb-1 block text-xs font-medium text-[#B6B9B4]"
          >
            Mật khẩu mới
          </label>
          <div className="relative">
            <input
              id="reset-new-password"
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Từ 6 ký tự"
              className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] py-2 pr-12 pl-3 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer font-mono-label text-[10px] text-[#B6B9B4] hover:text-[#ECEAE4]"
            >
              {showPassword ? "Ẩn" : "Hiện"}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="reset-confirm-password"
            className="mb-1 block text-xs font-medium text-[#B6B9B4]"
          >
            Nhập lại mật khẩu mới
          </label>
          <input
            id="reset-confirm-password"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Xác nhận"
            className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] px-3 py-2 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
          />
        </div>
      </div>

      {statusMsg && (
        <p className="text-xs font-medium text-[#9CD3CD]">{statusMsg}</p>
      )}
      {errorMsg && (
        <p role="alert" className="text-xs font-medium text-[#E07B56]">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-tactile mt-1 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C95B34] px-5 py-3 text-sm font-semibold text-[#ECEAE4] hover:bg-[#B34D29] disabled:opacity-60"
      >
        <span>
          {submitting
            ? "Đang cập nhật mật khẩu..."
            : "Xác nhận OTP & Đặt lại mật khẩu"}
        </span>
        <span aria-hidden="true">→</span>
      </button>

      <div className="flex items-center justify-between pt-1 text-xs">
        <button
          type="button"
          onClick={() => {
            setStep("request-otp");
            setErrorMsg(null);
            setStatusMsg(null);
          }}
          className="cursor-pointer text-[#B6B9B4] hover:text-[#ECEAE4]"
        >
          ← Đổi email khác
        </button>

        <button
          type="button"
          disabled={cooldown > 0 || resending}
          onClick={handleResendOtp}
          className="cursor-pointer font-semibold text-[#E07B56] disabled:cursor-not-allowed disabled:text-[#8E928D]"
        >
          {resending
            ? "Đang gửi lại..."
            : cooldown > 0
              ? `Gửi lại OTP (${cooldown}s)`
              : "Gửi lại mã OTP"}
        </button>
      </div>
    </form>
  );
}
