"use client";

import { useState } from "react";
import type { DepartmentAgent } from "@/data/deepsi-content";
import type { SerializedChatThread } from "@/lib/services/chat.service";

const STARTER_PROMPTS_BY_DEPT: Record<string, string[]> = {
  orchestrator: [
    "Lập quy trình phối hợp bán hàng đa kênh TikTok Shop + Shopee cho 1 ngày",
    "Tôi làm Affiliate 1 mình, hãy chia việc cho Content, Marketing và Kế toán AI",
    "Gom tin nhắn khách hỏi đêm qua và đối soát doanh thu ước tính hôm nay",
    "Tạo bộ kỹ năng riêng cho shop mỹ phẩm để trả lời khách và chốt đơn tự động",
  ],
  marketing: [
    "Phân tích 3 góc tiếp cận kéo traffic chi phí thấp cho ngành gia dụng tuần này",
    "Lên lịch chạy chiến dịch 7 ngày kết hợp Facebook Reels và TikTok",
  ],
  content: [
    "Biến 1 ý tưởng review sản phẩm thành bài Threads, kịch bản video 30s và bài blog",
    "Viết 5 hook mở đầu thu hút cho chiến dịch Affiliate cuối tuần",
  ],
  accounting: [
    "Tách công thức đối soát doanh thu Shopee sau phí sàn, voucher và hoa hồng Affiliate",
    "Lập mẫu theo dõi dòng tiền thu chi hằng ngày cho hộ kinh doanh",
  ],
  sales: [
    "Viết kịch bản nhắn tin chăm sóc lại khách đã hỏi giá nhưng chưa chốt đơn",
    "Tạo bảng xử lý 4 câu từ chối phổ biến khi khách chê giá cao",
  ],
  cskh: [
    "Soạn bộ câu trả lời nhanh 24/7 khi khách hỏi tình trạng vận đơn và đổi trả",
    "Tổng hợp quy trình xử lý khiếu nại giao thiếu hàng trên Zalo OA",
  ],
};

export function ChatMessageList({
  userName,
  activeDepartment,
  departments,
  messages,
  sending,
  onPickPrompt,
}: {
  userName: string;
  activeDepartment: DepartmentAgent | null;
  departments: DepartmentAgent[];
  messages: SerializedChatThread["messages"];
  sending: boolean;
  onPickPrompt: (prompt: string) => void;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  }

  if (messages.length === 0) {
    const deptKey = activeDepartment?.id || "orchestrator";
    const suggestions =
      STARTER_PROMPTS_BY_DEPT[deptKey] ||
      STARTER_PROMPTS_BY_DEPT.orchestrator;

    return (
      <div className="mx-auto flex max-w-3xl flex-1 flex-col justify-center px-4 py-10 sm:px-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <img
            src={activeDepartment?.sticker || "/stickers/automation-gear.png"}
            alt={activeDepartment?.name || "DeepSI Orchestrator"}
            className="h-20 w-20 shrink-0 object-contain"
          />
          <div>
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#C95B34]">
              {activeDepartment ? activeDepartment.code : "ORCHESTRATOR"} · Sẵn
              sàng nhận lệnh
            </span>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1E201F] sm:text-3xl">
              Xin chào {userName}, giao việc gì cho{" "}
              {activeDepartment
                ? activeDepartment.name
                : "Điều phối Tổng DeepSI"}
              ?
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#464946]">
              {activeDepartment
                ? activeDepartment.summary
                : "Mô tả mục tiêu vận hành của bạn — DeepSI sẽ tự điều phối phòng ban phù hợp, áp dụng kỹ năng mở miễn phí và trả về phương án thực thi ngay."}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {suggestions.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onPickPrompt(prompt)}
              className="card-lift cursor-pointer rounded-2xl border border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] p-4 text-left text-xs leading-relaxed font-medium text-[#1E201F] hover:border-[#C95B34]"
            >
              <div className="flex items-start justify-between gap-2">
                <span>{prompt}</span>
                <span className="font-mono-label text-[#C95B34]">↗</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-6 sm:px-6">
      {messages.map((msg) => {
        if (msg.role === "user") {
          return (
            <div key={msg.id} className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#2A2D2B] px-4 py-3 text-sm leading-relaxed text-[#ECEAE4] shadow-xs">
                <div className="whitespace-pre-wrap">{msg.content}</div>
                {(msg.skillUsed || (msg.platformsUsed?.length ?? 0) > 0) && (
                  <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[rgba(236,234,228,0.12)] pt-2 font-mono-label text-[10px] text-[#B6B9B4]">
                    {msg.skillUsed && (
                      <span className="rounded bg-[#C95B34]/25 px-1.5 py-0.5 text-[#ECEAE4]">
                        Skill: {msg.skillUsed}
                      </span>
                    )}
                    {msg.platformsUsed?.map((p) => (
                      <span
                        key={p}
                        className="rounded bg-[#363D3A] px-1.5 py-0.5"
                      >
                        #{p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        }

        const msgDept = departments.find((d) => d.id === msg.departmentId);
        return (
          <article key={msg.id} className="flex items-start gap-3">
            <img
              src={msgDept?.sticker || "/stickers/automation-gear.png"}
              alt=""
              className="mt-1 hidden h-10 w-10 shrink-0 object-contain sm:block"
            />
            <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm border border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 border-b border-[rgba(30,32,31,0.1)] pb-2.5">
                <span className="font-display text-xs font-bold text-[#1E201F]">
                  {msgDept ? msgDept.name : "Điều phối Tổng DeepSI"}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(msg.id, msg.content)}
                  className="cursor-pointer font-mono-label text-[11px] text-[#555855] hover:text-[#C95B34]"
                >
                  {copiedId === msg.id ? "Đã chép ✓" : "Sao chép"}
                </button>
              </div>

              {/* Agentic Step Trace */}
              {msg.steps && msg.steps.length > 0 && (
                <div className="mt-3 grid gap-1.5 rounded-xl bg-[#E5E3DC] p-3">
                  {msg.steps.map((step, i) => (
                    <div
                      key={step.title}
                      className="flex items-start gap-2 text-[11px]"
                    >
                      <span className="font-mono-label font-semibold text-[#3B7A75]">
                        0{i + 1}
                      </span>
                      <div>
                        <span className="font-semibold text-[#1E201F]">
                          {step.title}
                        </span>
                        <span className="text-[#555855]"> — {step.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3.5 whitespace-pre-wrap text-sm leading-relaxed text-[#1E201F]">
                {msg.content}
              </div>
            </div>
          </article>
        );
      })}

      {sending && (
        <div className="flex items-center gap-3 text-xs text-[#555855]">
          <img
            src={activeDepartment?.sticker || "/stickers/automation-gear.png"}
            alt=""
            className="h-8 w-8 animate-pulse object-contain"
          />
          <span className="font-mono-label">
            Agent đang xử lý và tổng hợp phương án...
          </span>
        </div>
      )}
    </div>
  );
}
