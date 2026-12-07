"use client";

import { FormEvent, useState } from "react";
import { OPEN_SKILLS } from "@/data/deepsi-content";
import type { SerializedChannelState } from "@/lib/services/integration.service";

export function ChatContextDrawer({
  open,
  onClose,
  selectedSkillId,
  onSelectSkill,
  channels,
  activePlatforms,
  onTogglePlatform,
  onRequestConnectChannel,
  onDisconnectChannel,
  onAddCustomDepartment,
}: {
  open: boolean;
  onClose: () => void;
  selectedSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
  channels: SerializedChannelState[];
  activePlatforms: string[];
  onTogglePlatform: (platformName: string) => void;
  onRequestConnectChannel: (channel: SerializedChannelState) => void;
  onDisconnectChannel: (slug: string) => void;
  onAddCustomDepartment: (dept: { name: string; roleTitle: string }) => void;
}) {
  const [tab, setTab] = useState<"skills" | "platforms" | "custom">("platforms");
  const [customName, setCustomName] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [customAddedMsg, setCustomAddedMsg] = useState<string | null>(null);

  if (!open) return null;

  const connectedChannels = channels.filter((c) => c.connected);
  const unconnectedChannels = channels.filter((c) => !c.connected);

  function handleAddCustom(e: FormEvent) {
    e.preventDefault();
    if (!customName.trim()) return;
    onAddCustomDepartment({
      name: customName.trim(),
      roleTitle: customRole.trim() || "Phòng ban tùy biến riêng",
    });
    setCustomAddedMsg(`Đã thêm "${customName.trim()}" vào danh sách Agent.`);
    setCustomName("");
    setCustomRole("");
  }

  return (
    <aside className="flex h-full w-full shrink-0 flex-col border-l border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] text-[#1E201F] sm:w-80">
      <div className="flex items-center justify-between border-b border-[rgba(30,32,31,0.12)] px-4 py-3.5">
        <span className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[#1E201F]">
          Ngữ cảnh &amp; Kênh
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng bảng ngữ cảnh"
          className="min-h-[34px] cursor-pointer rounded-lg px-2 text-xs text-[#555855] hover:text-[#1E201F]"
        >
          ✕
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 border-b border-[rgba(30,32,31,0.12)] p-2">
        <button
          type="button"
          onClick={() => setTab("platforms")}
          className={`min-h-[34px] cursor-pointer rounded-lg text-[11px] font-semibold transition-colors ${
            tab === "platforms"
              ? "bg-[#2A2D2B] text-[#ECEAE4]"
              : "text-[#555855] hover:bg-[#E5E3DC]"
          }`}
        >
          Kênh ({connectedChannels.length}/{channels.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("skills")}
          className={`min-h-[34px] cursor-pointer rounded-lg text-[11px] font-semibold transition-colors ${
            tab === "skills"
              ? "bg-[#2A2D2B] text-[#ECEAE4]"
              : "text-[#555855] hover:bg-[#E5E3DC]"
          }`}
        >
          Kỹ năng mở
        </button>
        <button
          type="button"
          onClick={() => setTab("custom")}
          className={`min-h-[34px] cursor-pointer rounded-lg text-[11px] font-semibold transition-colors ${
            tab === "custom"
              ? "bg-[#2A2D2B] text-[#ECEAE4]"
              : "text-[#555855] hover:bg-[#E5E3DC]"
          }`}
        >
          + Phòng ban
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === "platforms" && (
          <div className="space-y-5">
            {/* Connected Channels */}
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#3B7A75]">
                Đã kết nối &amp; Cấp quyền ({connectedChannels.length})
              </div>
              {connectedChannels.length === 0 ? (
                <p className="mt-2 rounded-xl border border-dashed border-[rgba(30,32,31,0.2)] bg-[#E5E3DC]/70 p-3 text-xs leading-relaxed text-[#555855]">
                  Bạn chưa kết nối kênh nào. Bấm <strong>Kết nối →</strong> bên
                  dưới để đăng nhập và cấp quyền cho hệ thống.
                </p>
              ) : (
                <div className="mt-2 space-y-2">
                  {connectedChannels.map((c) => {
                    const isActiveInChat = activePlatforms.includes(c.name);
                    return (
                      <div
                        key={c.slug}
                        className={`rounded-xl border p-2.5 transition-colors ${
                          isActiveInChat
                            ? "border-[#3B7A75] bg-[#E5E3DC]"
                            : "border-[rgba(30,32,31,0.14)] bg-[#E5E3DC]/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onTogglePlatform(c.name)}
                            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left"
                          >
                            <img
                              src={c.icon}
                              alt=""
                              className="h-5 w-5 shrink-0 object-contain"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-[#1E201F]">
                                {c.name}
                              </div>
                              <div className="truncate font-mono-label text-[10px] text-[#3B7A75]">
                                {c.accountLabel}
                              </div>
                            </div>
                          </button>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onTogglePlatform(c.name)}
                              className={`cursor-pointer rounded-md px-2 py-1 font-mono-label text-[10px] font-semibold ${
                                isActiveInChat
                                  ? "bg-[#3B7A75] text-[#ECEAE4]"
                                  : "bg-[#DEDBD3] text-[#1E201F]"
                              }`}
                            >
                              {isActiveInChat ? "Đang bật" : "Bật"}
                            </button>
                            <button
                              type="button"
                              onClick={() => onDisconnectChannel(c.slug)}
                              aria-label={`Ngắt kết nối ${c.name}`}
                              className="cursor-pointer rounded-md px-1.5 py-1 text-[10px] text-[#555855] hover:text-[#A84725]"
                            >
                              Ngắt
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Unconnected Channels */}
            {unconnectedChannels.length > 0 && (
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#C95B34]">
                  Chưa kết nối — Cần đăng nhập ({unconnectedChannels.length})
                </div>
                <div className="mt-2 space-y-2">
                  {unconnectedChannels.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => onRequestConnectChannel(c)}
                      className="flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[rgba(30,32,31,0.14)] bg-[#E5E3DC]/70 px-3 py-2 text-left transition-colors hover:border-[#C95B34] hover:bg-[#E5E3DC]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={c.icon}
                          alt=""
                          className="h-4 w-4 shrink-0 object-contain"
                        />
                        <span className="truncate text-xs font-semibold text-[#1E201F]">
                          {c.name}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-lg bg-[#2A2D2B] px-2.5 py-1 font-mono-label text-[10px] font-semibold text-[#ECEAE4]">
                        Kết nối →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "skills" && (
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-[#555855]">
              Bấm chọn một kỹ năng miễn phí bên dưới để gắn trực tiếp vào lệnh
              chat tiếp theo.
            </p>
            {OPEN_SKILLS.map((skill) => {
              const active = selectedSkillId === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => onSelectSkill(active ? null : skill.id)}
                  className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                    active
                      ? "border-[#C95B34] bg-[#2A2D2B] text-[#ECEAE4]"
                      : "border-[rgba(30,32,31,0.14)] bg-[#E5E3DC] text-[#1E201F] hover:border-[#C95B34]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold">
                      {skill.name}
                    </span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono-label text-[10px] ${
                        active
                          ? "bg-[#C95B34] text-[#ECEAE4]"
                          : "bg-[#DEDBD3] text-[#3B7A75]"
                      }`}
                    >
                      {active ? "Đang gắn" : skill.category}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-[11px] leading-relaxed ${
                      active ? "text-[#B6B9B4]" : "text-[#555855]"
                    }`}
                  >
                    {skill.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {tab === "custom" && (
          <form onSubmit={handleAddCustom} className="space-y-3">
            <p className="text-xs leading-relaxed text-[#555855]">
              Tạo thêm phòng ban AI chuyên biệt cho mô hình của bạn (VD: R&amp;D
              Sản phẩm, Booking KOC, Thu mua, Đặt lịch...).
            </p>
            <div>
              <label
                htmlFor="custom-dept-name"
                className="mb-1 block text-xs font-medium text-[#1E201F]"
              >
                Tên phòng ban mới
              </label>
              <input
                id="custom-dept-name"
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="VD: Booking KOC & KOL"
                className="min-h-[40px] w-full rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#E5E3DC] px-3 py-2 text-xs text-[#1E201F] focus:border-[#C95B34] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="custom-dept-role"
                className="mb-1 block text-xs font-medium text-[#1E201F]"
              >
                Nhiệm vụ chính
              </label>
              <input
                id="custom-dept-role"
                type="text"
                value={customRole}
                onChange={(e) => setCustomRole(e.target.value)}
                placeholder="VD: Lọc KOC phù hợp & theo dõi lịch lên bài"
                className="min-h-[40px] w-full rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#E5E3DC] px-3 py-2 text-xs text-[#1E201F] focus:border-[#C95B34] focus:outline-none"
              />
            </div>
            {customAddedMsg && (
              <p className="text-xs font-medium text-[#3B7A75]">
                {customAddedMsg}
              </p>
            )}
            <button
              type="submit"
              className="btn-tactile min-h-[42px] w-full cursor-pointer rounded-xl bg-[#C95B34] px-4 py-2 text-xs font-semibold text-[#ECEAE4] hover:bg-[#B34D29]"
            >
              + Thêm vào danh sách Agent
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}
