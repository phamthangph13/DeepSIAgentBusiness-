"use client";

import { FormEvent, useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function OtpVerifyForm({
  email,
  password,
  initialCooldown,
  expiryMinutes,
  onBackToRegister,
  onVerifiedGoLogin,
}: {
  email: string;
  password?: string;
  initialCooldown: number;
  expiryMinutes: number;
  onBackToRegister: () => void;
  onVerifiedGoLogin: () => void;
}) {
  const router = useRouter();
  const [otpCode, setOtpCode] = useState("");
  const [cooldown, setCooldown] = useState(initialCooldown);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function handleVerify(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const cleanCode = otpCode.trim().toUpperCase();
    if (cleanCode.length < 4) {
      setErrorMsg("Vui lòng nhập đầy đủ mã OTP gồm chữ và số từ email.");
      return;
    }

    setVerifying(true);
    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otpCode: cleanCode }),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Mã OTP chưa hợp lệ.");
        setVerifying(false);
        return;
      }

      if (password) {
        const loginRes = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });
        if (!loginRes?.error) {
          router.push("/dashboard");
          router.refresh();
          return;
        }
      }

      onVerifiedGoLogin();
    } catch {
      setErrorMsg("Lỗi kết nối khi xác thực OTP. Vui lòng thử lại.");
      setVerifying(false);
    }
  }

  async function handleResend() {
    setErrorMsg(null);
    setStatusMsg(null);
    setResending(true);
    try {
      const response = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "register" }),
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

  return (
    <form onSubmit={handleVerify} className="mt-4 flex flex-col gap-4">
      <div className="rounded-2xl border border-[#3B7A75]/45 bg-[#363D3A] p-4 text-xs leading-relaxed text-[#ECEAE4]">
        Mã OTP gồm <strong>chữ và số</strong> (hiệu lực {expiryMinutes} phút)
        đã được gửi tới <strong>{email}</strong>. Hãy kiểm tra hộp thư đến hoặc
        thư mục Spam.
      </div>

      <div>
        <label
          htmlFor="register-otp-input"
          className="mb-1.5 block text-xs font-medium text-[#B6B9B4]"
        >
          Nhập mã OTP (chữ và số)
        </label>
        <input
          id="register-otp-input"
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
          placeholder="VD: A7K9M2"
          autoComplete="one-time-code"
          className="min-h-[50px] w-full rounded-xl border border-[rgba(236,234,228,0.2)] bg-[#363D3A] px-4 py-2.5 text-center font-mono-label text-xl font-bold tracking-[0.28em] text-[#ECEAE4] placeholder:text-sm placeholder:tracking-normal placeholder:font-normal placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
        />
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
        disabled={verifying}
        className="btn-tactile flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C95B34] px-5 py-3 text-sm font-semibold text-[#ECEAE4] hover:bg-[#B34D29] disabled:opacity-60"
      >
        <span>
          {verifying
            ? "Đang kích hoạt tài khoản..."
            : "Xác nhận OTP & Kích hoạt"}
        </span>
        <span aria-hidden="true">→</span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
        <button
          type="button"
          onClick={onBackToRegister}
          className="cursor-pointer text-[#B6B9B4] hover:text-[#ECEAE4]"
        >
          ← Đổi email khác
        </button>

        <button
          type="button"
          disabled={cooldown > 0 || resending}
          onClick={handleResend}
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
