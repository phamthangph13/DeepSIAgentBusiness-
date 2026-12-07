"use client";

import { useState } from "react";
import { LoginStation } from "@/components/auth/LoginStation";

const LIVE_FLOW_CASES = [
  {
    id: "shop",
    label: "Đơn hàng TikTok Shop",
    trigger: "Khách hỏi size & phí ship lúc 23:14",
    steps: [
      { dept: "CSKH Agent", action: "Trả lời tồn kho & chốt mã ưu đãi trong 6s" },
      { dept: "Sales Agent", action: "Tạo đơn nháp & gắn tag khách mới" },
      { dept: "Kế toán Agent", action: "Ghi doanh thu dự kiến & tách phí sàn" },
    ],
  },
  {
    id: "affiliate",
    label: "Kịch bản Affiliate",
    trigger: "Sản phẩm gia dụng đang lên top tìm kiếm",
    steps: [
      { dept: "Marketing Agent", action: "Báo cáo từ khóa tăng 140% trong 24h" },
      { dept: "Content Agent", action: "Xuất 3 video ngắn + 1 bài Threads gắn link" },
      { dept: "Kế toán Agent", action: "Cập nhật hoa hồng ước tính về bảng tổng" },
    ],
  },
  {
    id: "agency",
    label: "Quy trình Agency",
    trigger: "Onboard nhãn hàng mỹ phẩm mới",
    steps: [
      { dept: "Marketing Agent", action: "Quét 10 đối thủ & đề xuất góc nội dung" },
      { dept: "Content Agent", action: "Khóa giọng văn riêng bằng Custom Skill" },
      { dept: "CSKH Agent", action: "Kích hoạt kịch bản trả lời comment tự động" },
    ],
  },
];

export function HeroLoginSection({
  configuredProviders,
  isLoggedIn,
  userName,
  userEmail,
}: {
  configuredProviders: { google: boolean; facebook: boolean; github: boolean };
  isLoggedIn: boolean;
  userName?: string | null;
  userEmail?: string | null;
}) {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const currentCase = LIVE_FLOW_CASES[activeCaseIdx];

  return (
    <section className="relative min-h-screen pt-24 pb-16 lg:pt-28 lg:pb-20">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Asymmetrical Column (58% -> 7 cols) */}
        <div className="animate-hero-enter flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#1E201F] sm:text-5xl lg:text-[3.5rem]">
              Một hệ thống.
              <br />
              <span className="text-[#C95B34]">Đủ mọi phòng ban AI.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#464946] sm:text-lg">
              Từ Marketing, Content Creator, Sales, CSKH, Kế toán đến Kho vận,
              Nhân sự, Pháp chế và Affiliate — kết nối thẳng vào Social Media và
              Sàn thương mại điện tử với chi phí nhẹ cho doanh nghiệp, hộ kinh
              doanh, cá nhân, Blogger và Agency.
            </p>
          </div>

          {/* Asymmetrical Live Dispatch Frame + Mascot Stickers */}
          <div className="relative mt-8 rounded-3xl border border-[rgba(30,32,31,0.16)] bg-[#D8D5CC] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(30,32,31,0.12)] pb-3.5">
              <div className="flex items-center gap-2">
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#555855]">
                  Luồng phối hợp trực tiếp
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LIVE_FLOW_CASES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCaseIdx(idx)}
                    className={`min-h-[34px] cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      idx === activeCaseIdx
                        ? "bg-[#2A2D2B] text-[#ECEAE4]"
                        : "bg-[#E5E3DC] text-[#1E201F] hover:bg-[#CECBC1]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid items-end gap-4 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <div className="flex items-center gap-2 font-mono-label text-xs text-[#3B7A75]">
                  <span>TÍN HIỆU ĐẦU VÀO:</span>
                  <span className="font-semibold text-[#1E201F]">
                    {currentCase.trigger}
                  </span>
                </div>

                <div className="mt-4 grid gap-2.5">
                  {currentCase.steps.map((step, i) => (
                    <div
                      key={step.dept}
                      className="flex items-start gap-3 rounded-xl border border-[rgba(30,32,31,0.1)] bg-[#E5E3DC] px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 font-mono-label text-[11px] font-semibold text-[#C95B34]">
                        0{i + 1}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#1E201F]">
                          {step.dept}
                        </div>
                        <div className="text-xs text-[#555855]">
                          {step.action}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mascot Stickers in dedicated asymmetrical stage (zero overlap) */}
              <div className="hidden items-end justify-end -space-x-4 sm:col-span-4 sm:flex">
                <img
                  src="/stickers/marketing-agent.png"
                  alt="Marketing AI Mascot"
                  className="h-20 w-20 -rotate-6 object-contain"
                />
                <img
                  src="/stickers/content-agent.png"
                  alt="Content AI Mascot"
                  className="z-10 h-24 w-24 translate-y-1 rotate-2 object-contain"
                />
                <img
                  src="/stickers/cskh-agent.png"
                  alt="CSKH AI Mascot"
                  className="h-20 w-20 rotate-6 object-contain"
                />
              </div>
            </div>

            {/* Key facts strip */}
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-[rgba(30,32,31,0.12)] pt-3.5 font-mono-label text-xs text-[#464946]">
              <span>✓ Kho kỹ năng mở 0đ</span>
              <span>✓ Customize quy trình riêng</span>
              <span>✓ Liên kết đa sàn & Social</span>
            </div>
          </div>
        </div>

        {/* Right Asymmetrical Column (42% -> 5 cols, deliberately offset vertically) */}
        <div className="animate-hero-enter lg:col-span-5 lg:mt-6">
          <LoginStation
            configuredProviders={configuredProviders}
            isLoggedIn={isLoggedIn}
            userName={userName}
            userEmail={userEmail}
          />
        </div>
      </div>
    </section>
  );
}
