"use client";

import { FormEvent, useEffect, useState } from "react";
import type { SerializedChannelState } from "@/lib/services/integration.service";

export function ChannelConnectModal({
  channel,
  onClose,
  onConnected,
}: {
  channel: SerializedChannelState | null;
  onClose: () => void;
  onConnected: (
    updatedChannels: SerializedChannelState[],
    connectedName: string
  ) => void;
}) {
  const [accountLabel, setAccountLabel] = useState("");
  const [customToken, setCustomToken] = useState("");
  const [showTokenInput, setShowTokenInput] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [waitingTelegramTap, setWaitingTelegramTap] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setAccountLabel("");
    setCustomToken("");
    setShowTokenInput(false);
    setWaitingTelegramTap(false);
    setErrorMsg(null);
  }, [channel?.slug]);

  useEffect(() => {
    if (!channel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [channel, onClose]);

  // Poll when waiting for user to press Start in Telegram app
  useEffect(() => {
    if (!waitingTelegramTap || channel?.slug !== "telegram") return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/integrations");
        const json = await res.json();
        const tg = json?.data?.find(
          (c: SerializedChannelState) => c.slug === "telegram"
        );
        if (tg?.connected) {
          onConnected(json.data, "Telegram");
          setWaitingTelegramTap(false);
          onClose();
        }
      } catch {
        // Keep polling gently
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [waitingTelegramTap, channel?.slug, onConnected, onClose]);

  if (!channel) return null;

  async function handleOneClickAuthorize() {
    if (!channel) return;
    setErrorMsg(null);

    if (channel.slug === "telegram" && channel.liveOAuthConfigured) {
      setConnecting(true);
      try {
        const res = await fetch("/api/integrations/telegram/start", {
          method: "POST",
        });
        const json = await res.json();
        if (json?.data?.deepLinkUrl) {
          window.open(json.data.deepLinkUrl, "_blank", "noopener,noreferrer");
          setWaitingTelegramTap(true);
          setConnecting(false);
          return;
        }
      } catch {
        setConnecting(false);
      }
    }

    if (channel.liveOAuthConfigured) {
      window.location.href = `/api/integrations/oauth/${channel.slug}/start`;
      return;
    }

    setConnecting(true);
    try {
      const response = await fetch("/api/integrations/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platformSlug: channel.slug,
          accountLabel: accountLabel.trim() || undefined,
          authMode: "sandbox",
        }),
      });
      const json = await response.json();
      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể kết nối kênh lúc này.");
        setConnecting(false);
        return;
      }
      onConnected(json.data, channel.name);
      onClose();
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setConnecting(false);
    }
  }

  async function handleTokenConnect(e: FormEvent) {
    e.preventDefault();
    if (!channel) return;
    setErrorMsg(null);

    if (!customToken.trim()) {
      setErrorMsg("Vui lòng nhập Token để xác thực.");
      return;
    }

    setConnecting(true);
    try {
      const response = await fetch("/api/integrations/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platformSlug: channel.slug,
          accountLabel: accountLabel.trim() || undefined,
          accessToken: customToken.trim(),
          authMode: "token",
        }),
      });
      const json = await response.json();
      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Token không hợp lệ.");
        setConnecting(false);
        return;
      }
      onConnected(json.data, channel.name);
      onClose();
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ. Vui lòng thử lại.");
    } finally {
      setConnecting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Kết nối kênh ${channel.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E201F]/70 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[rgba(236,234,228,0.16)] bg-[#E5E3DC] text-[#1E201F] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECEAE4] p-2">
              <img
                src={channel.icon}
                alt={channel.name}
                className="h-6 w-6 object-contain"
              />
            </div>
            <div>
              <div className="font-display text-base font-bold">
                Kết nối {channel.name}
              </div>
              <div className="font-mono-label text-[11px] text-[#555855]">
                {channel.protocol === "telegram-bot"
                  ? "Telegram Bot 1-Click Link"
                  : "OAuth 2.0 One-Click Authorization"}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] cursor-pointer rounded-xl border border-[rgba(30,32,31,0.18)] px-3 py-1 font-mono-label text-xs text-[#1E201F] hover:border-[#C95B34]"
          >
            Đóng [ESC]
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="rounded-2xl border border-[rgba(30,32,31,0.12)] bg-[#DEDBD3] p-4">
            <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#C95B34]">
              Quyền điều phối dữ liệu cho DeepSI
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#383B38]">
              {channel.permissionsSummary}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {channel.scopes.map((scope) => (
                <span
                  key={scope}
                  className="rounded-md bg-[#E5E3DC] px-2 py-0.5 font-mono-label text-[11px] text-[#3B7A75]"
                >
                  {scope}
                </span>
              ))}
            </div>
          </div>

          {waitingTelegramTap ? (
            <div className="rounded-2xl border border-[#3B7A75] bg-[#DEDBD3] p-4 text-xs leading-relaxed text-[#1E201F]">
              <strong>Đã mở Telegram!</strong> Bạn hãy bấm nút{" "}
              <strong>Start</strong> trong cửa sổ Telegram vừa mở — hệ thống sẽ
              tự động đồng bộ và đóng bảng này ngay lập tức.
            </div>
          ) : (
            <div>
              <label
                htmlFor="channel-account-label"
                className="mb-1 block text-xs font-medium text-[#464946]"
              >
                Tên gợi nhớ cho kênh (tuỳ chọn)
              </label>
              <input
                id="channel-account-label"
                type="text"
                value={accountLabel}
                onChange={(e) => setAccountLabel(e.target.value)}
                placeholder={`VD: ${channel.name} Chính thức`}
                className="min-h-[42px] w-full rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#DEDBD3] px-3.5 py-2 text-sm text-[#1E201F] placeholder:text-[#707370] focus:border-[#C95B34] focus:outline-none"
              />
            </div>
          )}

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#A84725]">
              {errorMsg}
            </p>
          )}

          <button
            type="button"
            disabled={connecting}
            onClick={handleOneClickAuthorize}
            className="btn-tactile flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#2A2D2B] px-5 py-3 text-sm font-semibold text-[#ECEAE4] hover:bg-[#C95B34] disabled:opacity-60"
          >
            <img
              src={channel.icon}
              alt=""
              className="h-5 w-5 rounded bg-[#ECEAE4] p-0.5 object-contain"
            />
            <span>
              {connecting
                ? `Đang kết nối ${channel.name}...`
                : channel.slug === "telegram" && channel.liveOAuthConfigured
                  ? "Mở Telegram & Bấm Start (1-Click) →"
                  : channel.liveOAuthConfigured
                    ? `Đăng nhập & Cấp quyền bằng ${channel.name} →`
                    : `Kết nối nhanh ${channel.name} (1-Click) →`}
            </span>
          </button>

          {channel.supportsCustomToken && (
            <div className="border-t border-[rgba(30,32,31,0.12)] pt-3">
              <button
                type="button"
                onClick={() => setShowTokenInput((prev) => !prev)}
                className="cursor-pointer text-xs font-semibold text-[#3B7A75] hover:underline"
              >
                {showTokenInput
                  ? "Ẩn nhập Token thủ công"
                  : channel.slug === "telegram"
                    ? "Hoặc kết nối bằng Telegram Bot Token riêng (từ @BotFather)"
                    : `Hoặc dán Access Token thật của ${channel.name}`}
              </button>

              {showTokenInput && (
                <form onSubmit={handleTokenConnect} className="mt-3 space-y-2.5">
                  <input
                    type="password"
                    value={customToken}
                    onChange={(e) => setCustomToken(e.target.value)}
                    placeholder={
                      channel.slug === "telegram"
                        ? "VD: 123456789:AAH..."
                        : "Dán Access Token"
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#DEDBD3] px-3.5 py-2 text-xs text-[#1E201F] focus:border-[#C95B34] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={connecting}
                    className="btn-tactile min-h-[40px] w-full cursor-pointer rounded-xl bg-[#3B7A75] px-4 py-2 text-xs font-semibold text-[#ECEAE4] hover:bg-[#2E625E] disabled:opacity-60"
                  >
                    Xác thực Token &amp; Kết nối
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
