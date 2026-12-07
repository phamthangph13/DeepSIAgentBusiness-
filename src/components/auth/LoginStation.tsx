"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { PolicyModal, PolicyTab } from "@/components/auth/PolicyModal";
import {
  ConfiguredProviders,
  SocialAuthButtons,
} from "@/components/auth/SocialAuthButtons";
import { LoginForm } from "@/components/auth/forms/LoginForm";
import { RegisterForm } from "@/components/auth/forms/RegisterForm";
import { OtpVerifyForm } from "@/components/auth/forms/OtpVerifyForm";
import { ForgotResetForm } from "@/components/auth/forms/ForgotResetForm";

type AuthViewMode = "login" | "register" | "verify-register" | "forgot";

export function LoginStation({
  configuredProviders,
  isLoggedIn,
  userName,
  userEmail,
}: {
  configuredProviders: ConfiguredProviders;
  isLoggedIn: boolean;
  userName?: string | null;
  userEmail?: string | null;
}) {
  const [mode, setMode] = useState<AuthViewMode>("login");
  const [email, setEmail] = useState("");
  const [pendingPassword, setPendingPassword] = useState<string | undefined>();
  const [otpCooldown, setOtpCooldown] = useState(60);
  const [otpExpiryMinutes, setOtpExpiryMinutes] = useState(10);

  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [policyTab, setPolicyTab] = useState<PolicyTab>("privacy");

  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [oauthError, setOauthError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  function switchMode(nextMode: AuthViewMode) {
    setMode(nextMode);
    setOauthError(null);
    setSuccessNotice(null);
  }

  function openPolicy(tab: PolicyTab) {
    setPolicyTab(tab);
    setPolicyModalOpen(true);
  }

  async function handleOAuth(provider: "google" | "facebook" | "github") {
    setOauthError(null);
    setSuccessNotice(null);

    if (!acceptedPolicy) {
      setOauthError(
        "Vui lòng đánh dấu đồng ý Điều khoản sử dụng & Chính sách bảo mật trước khi tiếp tục."
      );
      return;
    }

    if (!configuredProviders[provider]) {
      const envHint: Record<typeof provider, string> = {
        google: "AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET",
        facebook: "AUTH_FACEBOOK_ID / AUTH_FACEBOOK_SECRET",
        github: "AUTH_GITHUB_ID / AUTH_GITHUB_SECRET",
      };
      setOauthError(
        `Cổng OAuth ${provider.toUpperCase()} chưa được khai báo (${envHint[provider]}) trong .env.local. Vui lòng đăng ký / đăng nhập bằng Email OTP bên dưới.`
      );
      return;
    }

    setLoadingProvider(provider);
    try {
      await signIn(provider, { redirectTo: "/dashboard" });
    } catch {
      setOauthError("Không thể kết nối cổng đăng nhập. Vui lòng thử lại.");
      setLoadingProvider(null);
    }
  }

  if (isLoggedIn) {
    return (
      <div
        id="login-station"
        className="relative rounded-3xl border border-[rgba(236,234,228,0.14)] bg-[#2A2D2B] p-6 text-[#ECEAE4] shadow-xl sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[rgba(236,234,228,0.12)] pb-4">
          <span className="font-mono-label text-xs uppercase tracking-widest text-[#3B7A75]">
            Phiên đang hoạt động
          </span>
          <span className="font-mono-label text-xs text-[#B6B9B4]">
            Workspace Ready
          </span>
        </div>

        <h2 className="mt-5 font-display text-2xl font-bold tracking-tight">
          Chào mừng trở lại, {userName || "Nhà điều hành"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#B6B9B4]">
          Hệ thống của bạn đang kết nối với tài khoản{" "}
          <span className="text-[#ECEAE4]">{userEmail}</span>. Toàn bộ các phòng
          ban AI đã sẵn sàng nhận lệnh.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/dashboard"
            className="btn-tactile flex min-h-[48px] items-center justify-between rounded-xl bg-[#C95B34] px-5 py-3 text-sm font-semibold text-[#ECEAE4]"
          >
            <span>Mở Trạm điều hành DeepSI</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        id="login-station"
        className="relative rounded-3xl border border-[rgba(236,234,228,0.14)] bg-[#2A2D2B] p-6 text-[#ECEAE4] shadow-xl sm:p-8"
      >
        <img
          src="/stickers/plug-and-run.png"
          alt="Plug and Run"
          className="pointer-events-none absolute -top-9 -right-4 hidden h-16 w-16 rotate-6 object-contain drop-shadow-md sm:block"
        />

        {mode === "forgot" || mode === "verify-register" ? (
          <div className="flex items-center justify-between border-b border-[rgba(236,234,228,0.12)] pb-4 pr-12">
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="cursor-pointer font-mono-label text-xs text-[#C95B34] hover:underline"
            >
              ← Quay lại đăng nhập
            </button>
            <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#B6B9B4]">
              {mode === "verify-register"
                ? "Xác thực OTP"
                : "Khôi phục mật khẩu"}
            </span>
          </div>
        ) : (
          <div
            role="tablist"
            aria-label="Chế độ tài khoản"
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#1E201F]/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => switchMode("login")}
              className={`min-h-[40px] cursor-pointer rounded-lg text-xs font-semibold transition-colors ${
                mode === "login"
                  ? "bg-[#C95B34] text-[#ECEAE4]"
                  : "text-[#B6B9B4] hover:text-[#ECEAE4]"
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              onClick={() => switchMode("register")}
              className={`min-h-[40px] cursor-pointer rounded-lg text-xs font-semibold transition-colors ${
                mode === "register"
                  ? "bg-[#C95B34] text-[#ECEAE4]"
                  : "text-[#B6B9B4] hover:text-[#ECEAE4]"
              }`}
            >
              Đăng ký mới
            </button>
          </div>
        )}

        <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#ECEAE4]">
          {mode === "login" && "Vào trạm điều hành DeepSI"}
          {mode === "register" && "Tạo hệ thống vận hành riêng"}
          {mode === "verify-register" && "Xác thực mã OTP đăng ký"}
          {mode === "forgot" && "Quên & Đặt lại mật khẩu"}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#B6B9B4] sm:text-sm">
          {mode === "login" &&
            "Đăng nhập bằng Google, Facebook, GitHub hoặc email đã xác thực."}
          {mode === "register" &&
            "Hệ thống sẽ gửi mã OTP gồm chữ và số về email để kích hoạt tài khoản."}
          {mode === "verify-register" &&
            "Nhập mã OTP gồm chữ và số vừa được gửi vào email của bạn."}
          {mode === "forgot" &&
            "Nhận mã OTP chữ & số qua email để đặt lại mật khẩu mới an toàn."}
        </p>

        {successNotice && mode === "login" && (
          <div className="mt-4 rounded-xl border border-[#3B7A75]/60 bg-[#363D3A] px-3.5 py-2.5 text-xs font-medium text-[#9CD3CD]">
            {successNotice}
          </div>
        )}

        {(mode === "login" || mode === "register") && (
          <SocialAuthButtons
            loadingProvider={loadingProvider}
            onSelect={handleOAuth}
          />
        )}

        {mode === "login" && (
          <LoginForm
            email={email}
            onEmailChange={setEmail}
            acceptedPolicy={acceptedPolicy}
            onPolicyChange={setAcceptedPolicy}
            onOpenPolicy={openPolicy}
            onForgotPassword={() => switchMode("forgot")}
            onNeedOtpVerification={async (unverifiedEmail) => {
              setEmail(unverifiedEmail);
              setPendingPassword(undefined);
              try {
                await fetch("/api/auth/resend-otp", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    email: unverifiedEmail,
                    purpose: "register",
                  }),
                });
              } catch {
                // Keep UI flowing to OTP step even if cooldown applies
              }
              setMode("verify-register");
            }}
            externalError={oauthError}
            onClearExternalError={() => setOauthError(null)}
          />
        )}

        {mode === "register" && (
          <RegisterForm
            email={email}
            onEmailChange={setEmail}
            acceptedPolicy={acceptedPolicy}
            onPolicyChange={setAcceptedPolicy}
            onOpenPolicy={openPolicy}
            onOtpIssued={(data) => {
              setEmail(data.email);
              setPendingPassword(data.password);
              setOtpCooldown(data.cooldownSeconds);
              setOtpExpiryMinutes(data.expiryMinutes);
              setOauthError(null);
              setMode("verify-register");
            }}
            externalError={oauthError}
            onClearExternalError={() => setOauthError(null)}
          />
        )}

        {mode === "verify-register" && (
          <OtpVerifyForm
            email={email}
            password={pendingPassword}
            initialCooldown={otpCooldown}
            expiryMinutes={otpExpiryMinutes}
            onBackToRegister={() => switchMode("register")}
            onVerifiedGoLogin={() => {
              setMode("login");
              setSuccessNotice(
                "Tài khoản đã xác thực OTP thành công. Bạn có thể đăng nhập ngay."
              );
            }}
          />
        )}

        {mode === "forgot" && (
          <ForgotResetForm
            initialEmail={email}
            onResetComplete={(resetEmail) => {
              setEmail(resetEmail);
              setMode("login");
              setSuccessNotice(
                "Đặt lại mật khẩu thành công. Hãy đăng nhập bằng mật khẩu mới."
              );
            }}
          />
        )}
      </div>

      <PolicyModal
        open={policyModalOpen}
        activeTab={policyTab}
        onTabChange={setPolicyTab}
        onClose={() => setPolicyModalOpen(false)}
        onAccept={() => {
          setAcceptedPolicy(true);
          setOauthError(null);
        }}
      />
    </>
  );
}
