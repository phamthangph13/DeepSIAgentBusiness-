"use client";

import Link from "next/link";
import type { DepartmentAgent } from "@/data/deepsi-content";
import type { SerializedChatThread } from "@/lib/services/chat.service";

export function ChatSidebar({
  userName,
  userEmail,
  departments,
  activeDepartmentId,
  threads,
  activeThreadId,
  mobileOpen,
  onCloseMobile,
  onNewChat,
  onSelectDepartment,
  onSelectThread,
  onDeleteThread,
  onSignOut,
}: {
  userName: string;
  userEmail: string;
  departments: DepartmentAgent[];
  activeDepartmentId: string;
  threads: SerializedChatThread[];
  activeThreadId: string | null;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNewChat: () => void;
  onSelectDepartment: (deptId: string) => void;
  onSelectThread: (thread: SerializedChatThread) => void;
  onDeleteThread: (threadId: string) => void;
  onSignOut: () => void;
}) {
  const sidebarBody = (
    <aside className="flex h-full w-72 flex-col border-r border-[rgba(236,234,228,0.12)] bg-[#2A2D2B] text-[#ECEAE4]">
      {/* Top Brand + New Chat */}
      <div className="flex items-center justify-between border-b border-[rgba(236,234,228,0.1)] px-4 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C95B34] font-mono-label text-xs font-bold text-[#ECEAE4]">
            DS
          </span>
          <div className="leading-none">
            <div className="font-display text-sm font-bold tracking-tight">
              DeepSI
            </div>
            <div className="mt-0.5 font-mono-label text-[10px] uppercase tracking-wider text-[#B6B9B4]">
              Trạm Chat AI
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng thanh bên"
          className="min-h-[36px] rounded-lg px-2 text-xs text-[#B6B9B4] hover:text-[#ECEAE4] lg:hidden"
        >
          ✕
        </button>
      </div>

      <div className="p-3">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="btn-tactile flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-xl bg-[#C95B34] px-3.5 py-2 text-xs font-semibold text-[#ECEAE4] hover:bg-[#B34D29]"
        >
          <span>+ Phiên điều hành mới</span>
          <span aria-hidden="true">⌘N</span>
        </button>
      </div>

      {/* Scrollable Departments & Threads */}
      <div className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {/* AI Department Switcher */}
        <div>
          <div className="px-2 font-mono-label text-[10px] uppercase tracking-widest text-[#B6B9B4]">
            Chọn Phòng ban AI
          </div>
          <div className="mt-2 space-y-1">
            <button
              type="button"
              onClick={() => {
                onSelectDepartment("orchestrator");
                onCloseMobile();
              }}
              className={`flex min-h-[38px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                activeDepartmentId === "orchestrator"
                  ? "bg-[#363D3A] text-[#ECEAE4] ring-1 ring-[#C95B34]"
                  : "text-[#B6B9B4] hover:bg-[#363D3A]/60 hover:text-[#ECEAE4]"
              }`}
            >
              <img
                src="/stickers/automation-gear.png"
                alt=""
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span className="truncate font-semibold">
                Điều phối Tổng DeepSI
              </span>
            </button>

            {departments.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => {
                  onSelectDepartment(dept.id);
                  onCloseMobile();
                }}
                className={`flex min-h-[38px] w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                  activeDepartmentId === dept.id
                    ? "bg-[#363D3A] font-semibold text-[#ECEAE4] ring-1 ring-[#C95B34]"
                    : "text-[#B6B9B4] hover:bg-[#363D3A]/60 hover:text-[#ECEAE4]"
                }`}
              >
                {dept.sticker ? (
                  <img
                    src={dept.sticker}
                    alt=""
                    className="h-6 w-6 shrink-0 object-contain"
                  />
                ) : (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1E201F] font-mono-label text-[10px] text-[#C95B34]">
                    AI
                  </span>
                )}
                <span className="truncate">{dept.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Conversation History */}
        <div>
          <div className="px-2 font-mono-label text-[10px] uppercase tracking-widest text-[#B6B9B4]">
            Lịch sử hội thoại ({threads.length})
          </div>
          {threads.length === 0 ? (
            <p className="mt-2 px-2 text-[11px] leading-relaxed text-[#8E928D]">
              Chưa có hội thoại nào. Hãy gửi lệnh đầu tiên ở khung chat.
            </p>
          ) : (
            <div className="mt-2 space-y-1">
              {threads.map((thread) => {
                const isActive = thread.id === activeThreadId;
                return (
                  <div
                    key={thread.id}
                    className={`group flex items-center justify-between gap-1 rounded-xl px-2.5 py-2 text-xs transition-colors ${
                      isActive
                        ? "bg-[#363D3A] text-[#ECEAE4]"
                        : "text-[#B6B9B4] hover:bg-[#363D3A]/50 hover:text-[#ECEAE4]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectThread(thread);
                        onCloseMobile();
                      }}
                      className="min-w-0 flex-1 cursor-pointer truncate text-left"
                      title={thread.title}
                    >
                      {thread.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteThread(thread.id)}
                      aria-label={`Xóa hội thoại ${thread.title}`}
                      className="shrink-0 cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-[#8E928D] opacity-0 transition-opacity group-hover:opacity-100 hover:text-[#E07B56] focus:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom User Account Footer */}
      <div className="border-t border-[rgba(236,234,228,0.1)] bg-[#1E201F]/40 p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold text-[#ECEAE4]">
              {userName}
            </div>
            <div className="truncate font-mono-label text-[10px] text-[#B6B9B4]">
              {userEmail}
            </div>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-[34px] shrink-0 cursor-pointer rounded-lg border border-[rgba(236,234,228,0.18)] px-2.5 py-1 text-[11px] font-medium text-[#ECEAE4] hover:border-[#C95B34] hover:text-[#E07B56]"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <div className="hidden h-full shrink-0 lg:block">{sidebarBody}</div>

      {/* Mobile slide-over sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#1E201F]/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarBody}</div>
        </div>
      )}
    </>
  );
}
