"use client";

import { FormEvent, useState } from "react";
import { PolicyConsentBox } from "@/components/auth/PolicyConsentBox";
import type { PolicyTab } from "@/components/auth/PolicyModal";

export function RegisterForm({
  email,
  onEmailChange,
  acceptedPolicy,
  onPolicyChange,
  onOpenPolicy,
  onOtpIssued,
  externalError,
  onClearExternalError,
}: {
  email: string;
  onEmailChange: (val: string) => void;
  acceptedPolicy: boolean;
  onPolicyChange: (val: boolean) => void;
  onOpenPolicy: (tab: PolicyTab) => void;
  onOtpIssued: (data: {
    email: string;
    password: string;
    cooldownSeconds: number;
    expiryMinutes: number;
  }) => void;
  externalError: string | null;
  onClearExternalError: () => void;
}) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const displayedError = errorMsg || externalError;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    onClearExternalError();

    if (name.trim().length < 2) {
      setErrorMsg("Vui lòng nhập tên cá nhân, shop hoặc doanh nghiệp.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Vui lòng nhập địa chỉ email hợp lệ.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Mật khẩu cần tối thiểu 6 ký tự.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Mật khẩu xác nhận chưa khớp.");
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
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
          acceptedPolicy,
        }),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể đăng ký. Vui lòng thử lại.");
        setSubmitting(false);
        return;
      }

      onOtpIssued({
        email: json.data.email,
        password,
        cooldownSeconds: json.data.cooldownSeconds ?? 60,
        expiryMinutes: json.data.expiryMinutes ?? 10,
      });
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ. Vui lòng thử lại.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
      <div>
        <label
          htmlFor="reg-name"
          className="mb-1 block text-xs font-medium text-[#B6B9B4]"
        >
          Tên cá nhân / Shop / Doanh nghiệp
        </label>
        <input
          id="reg-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="VD: Minh An Studio hoặc Shop Gia Dụng"
          className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] px-3.5 py-2 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="reg-email"
          className="mb-1 block text-xs font-medium text-[#B6B9B4]"
        >
          Email nhận mã OTP
        </label>
        <input
          id="reg-email"
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="ban@doanhnghiep.vn"
          className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] px-3.5 py-2 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-password"
            className="mb-1 block text-xs font-medium text-[#B6B9B4]"
          >
            Mật khẩu
          </label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            htmlFor="reg-confirm"
            className="mb-1 block text-xs font-medium text-[#B6B9B4]"
          >
            Nhập lại mật khẩu
          </label>
          <input
            id="reg-confirm"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Xác nhận"
            className="min-h-[44px] w-full rounded-xl border border-[rgba(236,234,228,0.16)] bg-[#363D3A] px-3 py-2 text-sm text-[#ECEAE4] placeholder:text-[#8E928D] focus:border-[#C95B34] focus:outline-none"
          />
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
          {submitting
            ? "Đang gửi mã OTP về email..."
            : "Đăng ký & Nhận mã OTP"}
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
