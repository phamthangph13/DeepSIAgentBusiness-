"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { PolicyConsentBox } from "@/components/auth/PolicyConsentBox";
import type { PolicyTab } from "@/components/auth/PolicyModal";

export function LoginForm({
  email,
  onEmailChange,
  acceptedPolicy,
  onPolicyChange,
  onOpenPolicy,
  onForgotPassword,
  onNeedOtpVerification,
  externalError,
  onClearExternalError,
}: {
  email: string;
  onEmailChange: (val: string) => void;
  acceptedPolicy: boolean;
  onPolicyChange: (val: boolean) => void;
  onOpenPolicy: (tab: PolicyTab) => void;
  onForgotPassword: () => void;
  onNeedOtpVerification: (email: string) => void;
  externalError: string | null;
  onClearExternalError: () => void;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const displayedError = errorMsg || externalError;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    onClearExternalError();

    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Vui lòng nhập địa chỉ email hợp lệ.");
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg("Mật khẩu cần tối thiểu 6 ký tự.");
      return;
    }
    if (!acceptedPolicy) {
      setErrorMsg(
        "Vui lòng đánh dấu đồng ý Điều khoản sử dụng & Chính sách bảo mật."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        if (res.code === "UNVERIFIED_ACCOUNT") {
          onNeedOtpVerification(email.trim());
          return;
        }
        setErrorMsg("Email hoặc mật khẩu chưa chính xác.");
        setSubmitting(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Không thể đăng nhập lúc này. Vui lòng thử lại.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
      <div>
        <label
          htmlFor="login-email"
          className="mb-1 block text-xs font-medium text-[#B6B9B4]"
        >
          Email
        </label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="ban@doanhnghiep.vn"
          className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] px-3.5 py-2 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
        />
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label
            htmlFor="login-password"
            className="block text-xs font-medium text-[#B6B9B4]"
          >
            Mật khẩu
          </label>
          <button
            type="button"
            onClick={onForgotPassword}
            className="cursor-pointer text-xs font-medium text-[#E07B56] hover:underline"
          >
            Quên mật khẩu?
          </button>
        </div>
        <div className="relative">
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu"
            className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] py-2 pr-14 pl-3.5 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer font-mono-label text-[11px] text-[#B6B9B4] hover:text-[#ECEAE4]"
          >
            {showPassword ? "Ẩn" : "Hiện"}
          </button>
        </div>
      </div>

      <PolicyConsentBox
        checked={acceptedPolicy}
        onChange={(next) => {
          onPolicyChange(next);
          if (next) {
            setErrorMsg(null);
            onClearExternalError();
          }
        }}
        onOpenPolicy={onOpenPolicy}
      />

      {displayedError && (
        <p role="alert" className="text-xs font-medium text-[#E07B56]">
          {displayedError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-tactile mt-1 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C95B34] px-5 py-3 text-sm font-semibold text-[#ECEAE4] hover:bg-[#B34D29] disabled:opacity-60"
      >
        <span>
          {submitting ? "Đang xác thực..." : "Đăng nhập vào DeepSI"}
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
