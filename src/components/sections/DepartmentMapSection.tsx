"use client";

import { useState } from "react";
import {
  AUDIENCE_PROFILES,
  DEPARTMENT_AGENTS,
  DepartmentAgent,
} from "@/data/deepsi-content";

const GROUP_FILTERS: Array<"Tất cả" | DepartmentAgent["group"]> = [
  "Tất cả",
  "Tăng trưởng & Doanh thu",
  "Vận hành & Kho quỹ",
  "Quản trị & Mở rộng",
];

export function DepartmentMapSection() {
  const [selectedAudience, setSelectedAudience] = useState(
    AUDIENCE_PROFILES[0].id
  );
  const [selectedGroup, setSelectedGroup] = useState<
    "Tất cả" | DepartmentAgent["group"]
  >("Tất cả");

  const currentAudience =
    AUDIENCE_PROFILES.find((a) => a.id === selectedAudience) ||
    AUDIENCE_PROFILES[0];

  const visibleDepartments =
    selectedGroup === "Tất cả"
      ? DEPARTMENT_AGENTS
      : DEPARTMENT_AGENTS.filter((d) => d.group === selectedGroup);

  return (
    <section
      id="departments"
      className="border-t border-[rgba(30,32,31,0.14)] py-20 lg:py-24"
    >
      <div className="wrap grid items-start gap-12 lg:grid-cols-12">
        {/* Left Sticky Asymmetrical Anchor (4 cols) */}
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <span className="font-mono-label text-xs uppercase tracking-widest text-[#C95B34]">
            02 / Bản đồ Toàn bộ Phòng ban AI
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#1E201F] sm:text-4xl">
            Mọi vị trí trong bộ máy đều có AI đảm nhiệm.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#464946] sm:text-base">
            Không giới hạn ở vài phòng ban cơ bản. DeepSI phủ kín từ Marketing,
            Content, Sales, CSKH, Kế toán đến Kho vận, Affiliate, Nhân sự, Pháp
            chế, Phân tích BI — và cho phép bạn mở thêm phòng ban mới theo đúng
            đặc thù ngành.
          </p>

          {/* Audience Switcher */}
          <div className="mt-7">
            <div className="font-mono-label text-[11px] uppercase tracking-wider text-[#555855]">
              Chọn mô hình của bạn:
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {AUDIENCE_PROFILES.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelectedAudience(profile.id)}
                  className={`min-h-[40px] cursor-pointer rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    profile.id === selectedAudience
                      ? "border-[#2A2D2B] bg-[#2A2D2B] text-[#ECEAE4]"
                      : "border-[rgba(30,32,31,0.18)] bg-[#D8D5CC] text-[#1E201F] hover:border-[#C95B34]"
                  }`}
                >
                  {profile.label}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-[rgba(30,32,31,0.14)] bg-[#D8D5CC] p-5">
              <div className="font-display text-base font-bold text-[#1E201F]">
                {currentAudience.headline}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#464946]">
                {currentAudience.painSolved}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {currentAudience.recommendedStack.map((stack) => (
                  <span
                    key={stack}
                    className="rounded-md bg-[#E5E3DC] px-2.5 py-1 font-mono-label text-[11px] font-medium text-[#3B7A75]"
                  >
                    {stack}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Asymmetrical Staggered Grid (8 cols) */}
        <div className="lg:col-span-8">
          {/* Group Filter Tabs */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(30,32,31,0.12)] pb-4">
            <div className="flex flex-wrap gap-2">
              {GROUP_FILTERS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`min-h-[38px] cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedGroup === group
                      ? "bg-[#C95B34] text-[#ECEAE4]"
                      : "border border-[rgba(30,32,31,0.16)] bg-[#DEDBD3] text-[#1E201F] hover:border-[#C95B34]"
                  }`}
                >
                  {group === "Tất cả"
                    ? `Tất cả phòng ban (${DEPARTMENT_AGENTS.length}+)`
                    : group}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {visibleDepartments.map((agent, idx) => {
              const isOddStagger = idx % 2 === 1;
              return (
                <article
                  key={agent.id}
                  className={`card-lift relative flex flex-col justify-between rounded-3xl border border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] p-6 ${
                    isOddStagger ? "sm:translate-y-4" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="font-mono-label text-[11px] font-semibold uppercase tracking-widest"
                        style={{ color: agent.accentHex }}
                      >
                        {agent.code} · {agent.group}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#1E201F]">
                        {agent.name}
                      </h3>
                      <p className="text-xs font-medium text-[#555855]">
                        {agent.roleTitle}
                      </p>
                    </div>

                    {agent.sticker && (
                      <img
                        src={agent.sticker}
                        alt={`Sticker ${agent.name}`}
                        className="-mt-2 -mr-1 h-20 w-20 shrink-0 object-contain drop-shadow-sm"
                      />
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#383B38]">
                    {agent.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[rgba(30,32,31,0.1)] pt-4">
                    {agent.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#464946]"
                      >
                        <span
                          className="mt-0.5 font-bold"
                          style={{ color: agent.accentHex }}
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(30,32,31,0.1)] pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {agent.connectedTo.map((platform) => (
                        <span
                          key={platform}
                          className="rounded-md bg-[#E5E3DC] px-2.5 py-0.5 font-mono-label text-[11px] text-[#1E201F]"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-label text-[11px] text-[#555855]">
                      {agent.metricLabel}:{" "}
                      <strong className="text-[#1E201F]">
                        {agent.metricValue}
                      </strong>
                    </span>
                  </div>
                </article>
              );
            })}

            {/* Custom unlimited department expansion card */}
            <article className="card-lift flex flex-col justify-between rounded-3xl border border-dashed border-[#C95B34] bg-[#2A2D2B] p-6 text-[#ECEAE4] sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-xl">
                  <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#C95B34]">
                    DEPT-CUSTOM · Mở rộng không giới hạn
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    + Tự thiết lập thêm phòng ban đặc thù của riêng bạn
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B6B9B4]">
                    Từ R&amp;D sản phẩm, Thu mua nhà cung cấp, Quản lý chất
                    lượng (QA), Đặt lịch phòng khám đến Điều phối Booking KOC —
                    gắn kỹ năng mở có sẵn hoặc tự định nghĩa luồng xử lý riêng.
                  </p>
                </div>
                <a
                  href="#login-station"
                  className="btn-tactile inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-[#C95B34] px-5 py-2.5 text-sm font-semibold text-[#ECEAE4] hover:bg-[#B34D29]"
                >
                  Tạo phòng ban mới →
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
