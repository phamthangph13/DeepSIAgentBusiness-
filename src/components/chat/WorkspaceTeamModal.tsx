"use client";

import { FormEvent, useEffect, useState } from "react";
import type { SerializedWorkspace } from "@/lib/services/workspace.service";

export function WorkspaceTeamModal({
  open,
  workspace,
  currentUserEmail,
  onClose,
  onWorkspaceUpdated,
}: {
  open: boolean;
  workspace: SerializedWorkspace;
  currentUserEmail: string;
  onClose: () => void;
  onWorkspaceUpdated: (updated: SerializedWorkspace) => void;
}) {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"member" | "admin">("member");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isAdmin = workspace.members.some(
    (m) =>
      m.email === currentUserEmail.toLowerCase().trim() &&
      (m.role === "owner" || m.role === "admin")
  );

  async function handleInvite(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    if (!inviteEmail.trim() || !inviteEmail.includes("@")) {
      setErrorMsg("Vui lòng nhập email đồng nghiệp hợp lệ.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/workspace", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: inviteEmail.trim(),
          role: inviteRole,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể mời thành viên.");
        return;
      }
      onWorkspaceUpdated(json.data);
      setStatusMsg(json.message);
      setInviteEmail("");
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRemove(memberEmail: string) {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/workspace", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: memberEmail }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.message || "Không thể gỡ thành viên.");
        return;
      }
      onWorkspaceUpdated(json.data);
      setStatusMsg(json.message);
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ.");
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quản lý đội nhóm Workspace"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E201F]/70 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[rgba(236,234,228,0.16)] bg-[#E5E3DC] text-[#1E201F] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] px-6 py-4">
          <div>
            <div className="font-display text-base font-bold">
              {workspace.name}
            </div>
            <div className="font-mono-label text-[11px] text-[#555855]">
              Dùng chung kênh đã kết nối cho cả đội nhóm
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] cursor-pointer rounded-xl border border-[rgba(30,32,31,0.18)] px-3 py-1 font-mono-label text-xs hover:border-[#C95B34]"
          >
            Đóng [ESC]
          </button>
        </div>

        <div className="space-y-5 p-6">
          {isAdmin && (
            <form onSubmit={handleInvite} className="space-y-2.5">
              <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#C95B34]">
                Mời nhân sự / cộng sự vào Workspace
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="nhanvien@congty.vn"
                  className="min-h-[42px] flex-1 rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#DEDBD3] px-3.5 py-2 text-sm text-[#1E201F] placeholder:text-[#707370] focus:border-[#C95B34] focus:outline-none"
                />
                <select
                  value={inviteRole}
                  onChange={(e) =>
                    setInviteRole(e.target.value as "member" | "admin")
                  }
                  aria-label="Vai trò thành viên"
                  className="min-h-[42px] rounded-xl border border-[rgba(30,32,31,0.18)] bg-[#DEDBD3] px-3 py-2 text-xs font-semibold text-[#1E201F] focus:border-[#C95B34] focus:outline-none"
                >
                  <option value="member">Thành viên</option>
                  <option value="admin">Quản trị</option>
                </select>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-tactile min-h-[42px] cursor-pointer rounded-xl bg-[#2A2D2B] px-4 py-2 text-xs font-semibold text-[#ECEAE4] hover:bg-[#C95B34] disabled:opacity-60"
                >
                  {submitting ? "Đang mời..." : "+ Mời"}
                </button>
              </div>
            </form>
          )}

          {statusMsg && (
            <p className="text-xs font-medium text-[#3B7A75]">{statusMsg}</p>
          )}
          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#A84725]">
              {errorMsg}
            </p>
          )}

          <div>
            <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#555855]">
              Thành viên ({workspace.members.length})
            </div>
            <div className="mt-2 max-h-56 space-y-2 overflow-y-auto">
              {workspace.members.map((m) => (
                <div
                  key={m.email}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[rgba(30,32,31,0.12)] bg-[#DEDBD3] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-[#1E201F]">
                      {m.email}
                    </div>
                    <div className="font-mono-label text-[10px] uppercase text-[#555855]">
                      {m.role === "owner"
                        ? "Chủ sở hữu"
                        : m.role === "admin"
                          ? "Quản trị"
                          : "Thành viên"}
                    </div>
                  </div>
                  {isAdmin && m.role !== "owner" && (
                    <button
                      type="button"
                      onClick={() => handleRemove(m.email)}
                      className="cursor-pointer rounded-md px-2 py-1 text-[11px] text-[#A84725] hover:bg-[#E5E3DC]"
                    >
                      Gỡ
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
