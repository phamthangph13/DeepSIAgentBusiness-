"use client";

import { useState } from "react";
import { OPEN_SKILLS } from "@/data/deepsi-content";

export function OpenSkillSection() {
  const [filter, setFilter] = useState<"Tất cả" | "Miễn phí" | "Tùy biến sâu">(
    "Tất cả"
  );

  const visibleSkills =
    filter === "Tất cả"
      ? OPEN_SKILLS
      : OPEN_SKILLS.filter((s) => s.category === filter);

  return (
    <section
      id="open-skills"
      className="border-t border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] py-20 lg:py-24"
    >
      <div className="wrap">
        {/* Reversed Asymmetrical Split (7 cols visual left / 5 cols narrative right) */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 cols: Pulsing Skill Pipeline Diagram + Interactive Skill Cards */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Diagram Card */}
            <div className="relative rounded-3xl border border-[rgba(30,32,31,0.16)] bg-[#2A2D2B] p-6 text-[#ECEAE4]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(236,234,228,0.12)] pb-3">
                <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3B7A75]">
                  Cấu trúc Kỹ năng Mở (Open Skill Pipeline)
                </span>
                <span className="font-mono-label text-[11px] text-[#B6B9B4]">
                  Fork & Customize 100%
                </span>
              </div>

              {/* Visual Diagram Nodes with SVG Pulse */}
              <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
                {/* Node 1 */}
                <div className="rounded-2xl border border-[rgba(236,234,228,0.14)] bg-[#363D3A] p-4">
                  <div className="font-mono-label text-[10px] uppercase text-[#B6B9B4]">
                    01. Đầu vào
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#ECEAE4]">
                    Kênh & Dữ liệu thật
                  </div>
                  <p className="mt-1.5 text-xs text-[#B6B9B4]">
                    Tin nhắn Shopee, bình luận TikTok, file sao kê hoặc brief mới.
                  </p>
                </div>

                {/* Node 2 */}
                <div className="rounded-2xl border border-[#C95B34] bg-[#363D3A] p-4">
                  <div className="font-mono-label text-[10px] uppercase text-[#C95B34]">
                    02. Kho mở 0đ + Tùy biến
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#ECEAE4]">
                    Luật & Giọng văn riêng
                  </div>
                  <p className="mt-1.5 text-xs text-[#B6B9B4]">
                    Lấy kỹ năng miễn phí rồi sửa prompt, bảng giá, quy tắc duyệt.
                  </p>
                </div>

                {/* Node 3 */}
                <div className="rounded-2xl border border-[rgba(236,234,228,0.14)] bg-[#363D3A] p-4">
                  <div className="font-mono-label text-[10px] uppercase text-[#3B7A75]">
                    03. Hành động
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-[#ECEAE4]">
                    Chạy đa phòng ban
                  </div>
                  <p className="mt-1.5 text-xs text-[#B6B9B4]">
                    Trả lời khách, xuất bài đăng, ghi sổ kế toán không cần mở nhiều app.
                  </p>
                </div>
              </div>

              {/* SVG Signal Connector Line */}
              <div className="mt-4 hidden items-center justify-center sm:flex">
                <svg
                  viewBox="0 0 600 28"
                  className="h-7 w-full max-w-lg"
                  aria-hidden="true"
                >
                  <line
                    x1="40"
                    y1="14"
                    x2="560"
                    y2="14"
                    stroke="rgba(236,234,228,0.16)"
                    strokeWidth="2"
                  />
                  <line
                    x1="40"
                    y1="14"
                    x2="560"
                    y2="14"
                    stroke="#C95B34"
                    strokeWidth="2.5"
                    className="diagram-pulse"
                  />
                  <circle cx="40" cy="14" r="5" fill="#3B7A75" />
                  <circle cx="300" cy="14" r="6" fill="#C95B34" />
                  <circle cx="560" cy="14" r="5" fill="#ECEAE4" />
                </svg>
              </div>
            </div>

            {/* Filter & Skill List */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(["Tất cả", "Miễn phí", "Tùy biến sâu"] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        filter === tab
                          ? "bg-[#2A2D2B] text-[#ECEAE4]"
                          : "border border-[rgba(30,32,31,0.16)] bg-[#E5E3DC] text-[#1E201F] hover:border-[#C95B34]"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
              <span className="font-mono-label text-xs text-[#555855]">
                Hiển thị {visibleSkills.length} kỹ năng tiêu biểu
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {visibleSkills.map((skill) => (
                <article
                  key={skill.id}
                  className="card-lift flex flex-col justify-between rounded-2xl border border-[rgba(30,32,31,0.14)] bg-[#E5E3DC] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono-label text-[11px] font-semibold ${
                          skill.category === "Miễn phí"
                            ? "bg-[#3B7A75]/15 text-[#2D625E]"
                            : "bg-[#C95B34]/15 text-[#A84725]"
                        }`}
                      >
                        {skill.category}
                      </span>
                      <span className="font-mono-label text-[11px] text-[#555855]">
                        {skill.forks}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#1E201F]">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#464946]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[rgba(30,32,31,0.1)] pt-3 text-[11px] text-[#555855]">
                    <div>
                      <strong className="text-[#1E201F]">Kích hoạt:</strong>{" "}
                      {skill.trigger}
                    </div>
                    <div className="mt-0.5">
                      <strong className="text-[#1E201F]">Đầu ra:</strong>{" "}
                      {skill.output}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Editorial Story + Stickers */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-label text-xs uppercase tracking-widest text-[#3B7A75]">
                03 / Thư viện Kỹ năng Mở
              </span>
              <img
                src="/stickers/open-skill.png"
                alt="Open Skill Decal"
                className="h-20 w-20 -rotate-6 object-contain"
              />
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#1E201F] sm:text-4xl">
              Kho kỹ năng mở 0đ. Tự may đo theo cách bạn làm việc.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#464946] sm:text-base">
              Mọi doanh nghiệp hay hộ kinh doanh đều có bí quyết riêng: cách chốt
              khách, bảng chiết khấu, hay giọng văn viết bài không lẫn vào đâu.
              Thay vì gò mình vào phần mềm đóng cứng, DeepSI mở miễn phí toàn bộ
              thư viện kỹ năng nền tảng để bạn sao chép và sửa từng bước.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-[rgba(30,32,31,0.14)] bg-[#E5E3DC] p-5">
              <div className="flex items-start gap-3">
                <img
                  src="/stickers/automation-gear.png"
                  alt="Automation Gear"
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#1E201F]">
                    Customize kỹ năng riêng cho khách hàng & Agency
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#464946]">
                    Đóng gói kỹ năng riêng cho từng nhãn hàng, nạp file sản phẩm
                    nội bộ và khóa quyền dùng riêng trong workspace của bạn.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#login-station"
                className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2A2D2B] px-5 py-2.5 text-sm font-semibold text-[#ECEAE4] hover:bg-[#1E201F]"
              >
                <span>Mở kho kỹ năng ngay</span>
                <span aria-hidden="true">→</span>
              </a>
              <span className="font-mono-label text-xs text-[#555855]">
                Không giới hạn lượt cài kỹ năng
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
