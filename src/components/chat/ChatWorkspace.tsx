"use client";

import { useEffect, useRef, useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import {
  DEPARTMENT_AGENTS,
  DepartmentAgent,
} from "@/data/deepsi-content";
import type { SerializedChatThread } from "@/lib/services/chat.service";
import type { SerializedChannelState } from "@/lib/services/integration.service";
import type { SerializedWorkspace } from "@/lib/services/workspace.service";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatComposer } from "@/components/chat/ChatComposer";
import { ChatContextDrawer } from "@/components/chat/ChatContextDrawer";
import { ChannelConnectModal } from "@/components/chat/ChannelConnectModal";
import { WorkspaceTeamModal } from "@/components/chat/WorkspaceTeamModal";

export function ChatWorkspace({
  userName,
  userEmail,
  initialWorkspace,
  initialThreads,
  initialChannels,
}: {
  userName: string;
  userEmail: string;
  initialWorkspace: SerializedWorkspace;
  initialThreads: SerializedChatThread[];
  initialChannels: SerializedChannelState[];
}) {
  const [workspace, setWorkspace] =
    useState<SerializedWorkspace>(initialWorkspace);
  const [teamModalOpen, setTeamModalOpen] = useState(false);

  const [departments, setDepartments] =
    useState<DepartmentAgent[]>(DEPARTMENT_AGENTS);
  const [threads, setThreads] =
    useState<SerializedChatThread[]>(initialThreads);
  const [channels, setChannels] =
    useState<SerializedChannelState[]>(initialChannels);
  const [connectTarget, setConnectTarget] =
    useState<SerializedChannelState | null>(null);

  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    initialThreads[0]?.id ?? null
  );
  const [activeDepartmentId, setActiveDepartmentId] = useState<string>(
    initialThreads[0]?.departmentId ?? "orchestrator"
  );

  const [input, setInput] = useState("");
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activePlatforms, setActivePlatforms] = useState<string[]>(() =>
    initialChannels.filter((c) => c.connected).map((c) => c.name)
  );
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [contextDrawerOpen, setContextDrawerOpen] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth >= 1280) {
      setContextDrawerOpen(true);
    }
  }, []);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? null;
  const activeMessages = activeThread?.messages ?? [];

  const activeDepartment =
    departments.find((d) => d.id === activeDepartmentId) ?? null;
  const activeDeptName = activeDepartment
    ? activeDepartment.name
    : "Điều phối Tổng DeepSI";

  const connectedCount = channels.filter((c) => c.connected).length;

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [activeMessages.length, sending]);

  function handleNewChat() {
    setActiveThreadId(null);
    setErrorMsg(null);
  }

  function handleSelectDepartment(deptId: string) {
    setActiveDepartmentId(deptId);
    if (!activeThread || activeThread.messages.length > 0) {
      setActiveThreadId(null);
    }
  }

  function handleSelectThread(thread: SerializedChatThread) {
    setActiveThreadId(thread.id);
    setActiveDepartmentId(thread.departmentId || "orchestrator");
    setErrorMsg(null);
  }

  async function handleDeleteThread(threadId: string) {
    try {
      await fetch(`/api/chat/threads/${threadId}`, { method: "DELETE" });
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      if (activeThreadId === threadId) {
        setActiveThreadId(null);
      }
    } catch {
      // Ignore deletion network errors quietly
    }
  }

  function handleTogglePlatform(name: string) {
    const channel = channels.find((c) => c.name === name);
    if (channel && !channel.connected) {
      setConnectTarget(channel);
      return;
    }
    setActivePlatforms((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  }

  function handleChannelConnected(
    updatedChannels: SerializedChannelState[],
    connectedName: string
  ) {
    setChannels(updatedChannels);
    setActivePlatforms((prev) =>
      prev.includes(connectedName) ? prev : [...prev, connectedName]
    );
  }

  async function handleDisconnectChannel(slug: string) {
    try {
      const response = await fetch("/api/integrations/disconnect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platformSlug: slug }),
      });
      const json = await response.json();
      if (response.ok && json.ok) {
        const updatedChannels: SerializedChannelState[] = json.data;
        setChannels(updatedChannels);
        const disconnected = updatedChannels.find((c) => c.slug === slug);
        if (disconnected) {
          setActivePlatforms((prev) =>
            prev.filter((p) => p !== disconnected.name)
          );
        }
      }
    } catch {
      // Ignore network disconnect errors quietly
    }
  }

  function handleAddCustomDepartment({
    name,
    roleTitle,
  }: {
    name: string;
    roleTitle: string;
  }) {
    const newId = `custom-${Date.now()}`;
    const customDept: DepartmentAgent = {
      id: newId,
      code: `DEPT-${departments.length + 1}`,
      group: "Quản trị & Mở rộng",
      name,
      roleTitle,
      sticker: "/stickers/open-skill.png",
      accentHex: "#C95B34",
      summary: roleTitle,
      deliverables: [roleTitle],
      connectedTo: activePlatforms.slice(0, 3),
      metricLabel: "Trạng thái",
      metricValue: "Phòng ban tùy biến",
    };
    setDepartments((prev) => [...prev, customDept]);
    setActiveDepartmentId(newId);
    setActiveThreadId(null);
  }

  async function sendPrompt(promptText: string) {
    const cleanPrompt = promptText.trim();
    if (!cleanPrompt || sending) return;

    setErrorMsg(null);
    setSending(true);
    setInput("");

    try {
      const response = await fetch("/api/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          threadId: activeThreadId,
          departmentId: activeDepartmentId,
          prompt: cleanPrompt,
          skillId: selectedSkillId,
          platforms: activePlatforms,
        }),
      });
      const json = await response.json();

      if (!response.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể gửi lệnh tới AI Agent.");
        setInput(cleanPrompt);
        setSending(false);
        return;
      }

      const updatedThread: SerializedChatThread = json.data;
      setThreads((prev) => {
        const without = prev.filter((t) => t.id !== updatedThread.id);
        return [updatedThread, ...without];
      });
      setActiveThreadId(updatedThread.id);
    } catch {
      setErrorMsg("Mất kết nối máy chủ. Vui lòng thử lại.");
      setInput(cleanPrompt);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <div className="flex h-dvh w-full overflow-hidden bg-[#E5E3DC] text-[#1E201F]">
        <ChatSidebar
          userName={userName}
          userEmail={userEmail}
          departments={departments}
          activeDepartmentId={activeDepartmentId}
          threads={threads}
          activeThreadId={activeThreadId}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onNewChat={handleNewChat}
          onSelectDepartment={handleSelectDepartment}
          onSelectThread={handleSelectThread}
          onDeleteThread={handleDeleteThread}
          onSignOut={() => signOut({ redirectTo: "/" })}
        />

        {/* Main Chat Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Minimal Workspace Strip */}
          <header className="flex items-center justify-between gap-3 border-b border-[rgba(30,32,31,0.12)] bg-[#DEDBD3] px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Mở danh sách phòng ban và hội thoại"
                className="min-h-[38px] cursor-pointer rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#E5E3DC] px-3 py-1.5 text-xs font-semibold lg:hidden"
              >
                ☰ Menu
              </button>

              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={
                    activeDepartment?.sticker || "/stickers/automation-gear.png"
                  }
                  alt=""
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-bold text-[#1E201F]">
                    {activeDeptName}
                  </div>
                  <div className="truncate font-mono-label text-[11px] text-[#555855]">
                    {activeDepartment
                      ? activeDepartment.roleTitle
                      : "Tự động phân công mọi phòng ban trong hệ thống"}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setTeamModalOpen(true)}
                className="min-h-[36px] cursor-pointer rounded-xl border border-[rgba(30,32,31,0.16)] bg-[#E5E3DC] px-3 py-1.5 text-xs font-semibold text-[#1E201F] hover:border-[#C95B34]"
              >
                Đội nhóm ({workspace.members.length})
              </button>
              <Link
                href="/"
                className="hidden min-h-[36px] items-center rounded-xl border border-[rgba(30,32,31,0.16)] px-3 py-1.5 text-xs font-semibold text-[#1E201F] hover:border-[#C95B34] sm:inline-flex"
              >
                Trang chủ
              </Link>
              <button
                type="button"
                onClick={() => setContextDrawerOpen((prev) => !prev)}
                className="min-h-[36px] cursor-pointer rounded-xl bg-[#2A2D2B] px-3 py-1.5 font-mono-label text-[11px] font-medium text-[#ECEAE4] hover:bg-[#C95B34]"
              >
                {contextDrawerOpen
                  ? "Ẩn bảng phải"
                  : `Kênh (${connectedCount}/${channels.length})`}
              </button>
            </div>
          </header>

          {/* Quick-connect strip when 0 channels connected */}
          {connectedCount === 0 && (
            <div className="border-b border-[rgba(30,32,31,0.1)] bg-[#DEDBD3]/80 px-4 py-2 sm:px-6">
              <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#383B38]">
                  Chưa có kênh nào được kết nối. Kết nối 1-Click:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {channels
                    .filter((c) =>
                      ["telegram", "facebook", "tiktok", "shopee"].includes(
                        c.slug
                      )
                    )
                    .map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => setConnectTarget(c)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(30,32,31,0.16)] bg-[#E5E3DC] px-2.5 py-1 font-medium text-[#1E201F] hover:border-[#C95B34]"
                      >
                        <img
                          src={c.icon}
                          alt=""
                          className="h-3.5 w-3.5 object-contain"
                        />
                        <span>+ {c.name}</span>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Scrollable Message Thread */}
          <div
            ref={scrollContainerRef}
            className="flex flex-1 flex-col overflow-y-auto"
          >
            <ChatMessageList
              userName={userName}
              activeDepartment={activeDepartment}
              departments={departments}
              messages={activeMessages}
              sending={sending}
              onPickPrompt={(prompt) => sendPrompt(prompt)}
            />
          </div>

          {errorMsg && (
            <div className="mx-auto mb-2 w-full max-w-3xl px-4 sm:px-6">
              <p
                role="alert"
                className="rounded-xl border border-[#C95B34]/40 bg-[#DEDBD3] px-3.5 py-2 text-xs font-medium text-[#A84725]"
              >
                {errorMsg}
              </p>
            </div>
          )}

          <ChatComposer
            input={input}
            onInputChange={setInput}
            sending={sending}
            selectedSkillId={selectedSkillId}
            onClearSkill={() => setSelectedSkillId(null)}
            activePlatforms={activePlatforms}
            drawerOpen={contextDrawerOpen}
            onToggleDrawer={() => setContextDrawerOpen((prev) => !prev)}
            onSubmit={() => sendPrompt(input)}
            departmentName={activeDeptName}
          />
        </div>

        {/* Right Context Rail (Desktop inline, Mobile overlay) */}
        {contextDrawerOpen && (
          <div className="hidden h-full xl:block">
            <ChatContextDrawer
              open={contextDrawerOpen}
              onClose={() => setContextDrawerOpen(false)}
              selectedSkillId={selectedSkillId}
              onSelectSkill={setSelectedSkillId}
              channels={channels}
              activePlatforms={activePlatforms}
              onTogglePlatform={handleTogglePlatform}
              onRequestConnectChannel={setConnectTarget}
              onDisconnectChannel={handleDisconnectChannel}
              onAddCustomDepartment={handleAddCustomDepartment}
            />
          </div>
        )}

        {contextDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end xl:hidden">
            <div
              className="fixed inset-0 bg-[#1E201F]/60 backdrop-blur-xs"
              onClick={() => setContextDrawerOpen(false)}
            />
            <div className="relative z-10 h-full">
              <ChatContextDrawer
                open={contextDrawerOpen}
                onClose={() => setContextDrawerOpen(false)}
                selectedSkillId={selectedSkillId}
                onSelectSkill={setSelectedSkillId}
                channels={channels}
                activePlatforms={activePlatforms}
                onTogglePlatform={handleTogglePlatform}
                onRequestConnectChannel={setConnectTarget}
                onDisconnectChannel={handleDisconnectChannel}
                onAddCustomDepartment={handleAddCustomDepartment}
              />
            </div>
          </div>
        )}
      </div>

      <ChannelConnectModal
        channel={connectTarget}
        onClose={() => setConnectTarget(null)}
        onConnected={handleChannelConnected}
      />

      <WorkspaceTeamModal
        open={teamModalOpen}
        workspace={workspace}
        currentUserEmail={userEmail}
        onClose={() => setTeamModalOpen(false)}
        onWorkspaceUpdated={setWorkspace}
      />
    </>
  );
}
