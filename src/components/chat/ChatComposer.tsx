"use client";

import { FormEvent, KeyboardEvent } from "react";
import { OPEN_SKILLS } from "@/data/deepsi-content";

export function ChatComposer({
  input,
  onInputChange,
  sending,
  selectedSkillId,
  onClearSkill,
  activePlatforms,
  drawerOpen,
  onToggleDrawer,
  onSubmit,
  departmentName,
}: {
  input: string;
  onInputChange: (val: string) => void;
  sending: boolean;
  selectedSkillId: string | null;
  onClearSkill: () => void;
  activePlatforms: string[];
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  onSubmit: () => void;
  departmentName: string;
}) {
  const selectedSkill = OPEN_SKILLS.find((s) => s.id === selectedSkillId);

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!sending && input.trim()) {
        onSubmit();
      }
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    if (!sending && input.trim()) {
      onSubmit();
    }
  }

  return (
    <div className="border-t border-[rgba(30,32,31,0.12)] bg-[#E5E3DC] px-4 py-3 sm:px-6 sm:py-4">
      <form
        onSubmit={handleFormSubmit}
        className="mx-auto max-w-3xl rounded-2xl border border-[rgba(30,32,31,0.18)] bg-[#DEDBD3] p-3 shadow-xs focus-within:border-[#C95B34]"
      >
        {/* Attached Skill & Active Channels Bar */}
        {(selectedSkill || activePlatforms.length > 0) && (
          <div className="mb-2 flex flex-wrap items-center gap-1.5 border-b border-[rgba(30,32,31,0.1)] pb-2">
            {selectedSkill && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2A2D2B] px-2.5 py-1 font-mono-label text-[11px] text-[#ECEAE4]">
                <span>Kỹ năng: {selectedSkill.name}</span>
                <button
                  type="button"
                  onClick={onClearSkill}
                  aria-label="Gỡ kỹ năng"
                  className="cursor-pointer text-[#C95B34] hover:text-[#ECEAE4]"
                >
                  ✕
                </button>
              </span>
            )}
            {activePlatforms.slice(0, 4).map((p) => (
              <span
                key={p}
                className="rounded-lg bg-[#E5E3DC] px-2 py-0.5 font-mono-label text-[11px] text-[#3B7A75]"
              >
                #{p}
              </span>
            ))}
            {activePlatforms.length > 4 && (
              <span className="font-mono-label text-[11px] text-[#555855]">
                +{activePlatforms.length - 4} kênh
              </span>
            )}
          </div>
        )}

        <textarea
          rows={2}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Giao việc cho ${departmentName}... (Enter để gửi, Shift+Enter xuống dòng)`}
          aria-label="Nhập yêu cầu cho AI Agent"
          className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#1E201F] placeholder:text-[#666966] focus:outline-none"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDrawer}
              className={`min-h-[36px] cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                drawerOpen
                  ? "border-[#2A2D2B] bg-[#2A2D2B] text-[#ECEAE4]"
                  : "border-[rgba(30,32,31,0.16)] bg-[#E5E3DC] text-[#1E201F] hover:border-[#C95B34]"
              }`}
            >
              {drawerOpen ? "Ẩn Kỹ năng & Kênh" : "+ Gắn Kỹ năng / Kênh"}
            </button>
          </div>

          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="btn-tactile inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl bg-[#C95B34] px-4 py-1.5 text-xs font-semibold text-[#ECEAE4] hover:bg-[#B34D29] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>{sending ? "Đang xử lý..." : "Gửi lệnh"}</span>
            <span aria-hidden="true">↵</span>
          </button>
        </div>
      </form>
    </div>
  );
}
