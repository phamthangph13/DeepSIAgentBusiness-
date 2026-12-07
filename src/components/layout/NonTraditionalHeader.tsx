"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  {
    index: "01",
    label: "Đăng nhập & Khởi động",
    desc: "Truy cập bằng Google, Facebook, GitHub hoặc email công việc",
    href: "#login-station",
    sticker: "/stickers/plug-and-run.png",
  },
  {
    index: "02",
    label: "Toàn bộ Phòng ban AI",
    desc: "Marketing, Content, Sales, CSKH, Kế toán, Kho vận, HR, Pháp chế, BI...",
    href: "#departments",
    sticker: "/stickers/open-skill.png",
  },
  {
    index: "03",
    label: "Kho Kỹ năng Mở",
    desc: "Miễn phí sử dụng & tùy biến quy trình theo doanh nghiệp",
    href: "#open-skills",
    sticker: "/stickers/auto-24-7.png",
  },
  {
    index: "04",
    label: "Kết nối Kênh & Chi phí",
    desc: "Đồng bộ Social Media, Sàn TMĐT với chi phí tối ưu",
    href: "#platforms-cost",
    sticker: "/stickers/open-skill.png",
  },
];

export function NonTraditionalHeader({
  isLoggedIn,
  userName,
}: {
  isLoggedIn: boolean;
  userName?: string | null;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [showFloatingRail, setShowFloatingRail] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32);
      setShowFloatingRail(window.scrollY > 420);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setDrawerOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      {/* Split-corner architectural header: clean brand lockup left + command index trigger right */}
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 py-5 transition-colors duration-200 ${
          isScrolled
            ? "bg-gradient-to-b from-[#E5E3DC] via-[#E5E3DC]/85 to-transparent"
            : ""
        }`}
      >
        <div className="wrap flex items-center justify-between gap-4">
          {/* Top-left Brand Anchor (no rounded pill box or status dot) */}
          <Link
            href="#login-station"
            className="pointer-events-auto group inline-flex min-h-[44px] items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2A2D2B] font-mono-label text-xs font-bold tracking-tight text-[#ECEAE4] transition-colors group-hover:bg-[#C95B34]">
              DS
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-[#1E201F]">
                DeepSI
              </span>
              <span className="mt-0.5 hidden font-mono-label text-[10px] uppercase tracking-widest text-[#555855] sm:block">
                Vận hành hệ thống
              </span>
            </span>
          </Link>

          {/* Top-right Editorial Command Trigger */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C95B34] px-4 py-2 text-xs font-semibold text-[#ECEAE4]"
              >
                <span>Trạm của {userName || "bạn"}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label="Mở bảng điều hướng hệ thống DeepSI"
              className="btn-tactile inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-[rgba(30,32,31,0.2)] bg-[#2A2D2B] px-4 py-2 text-xs font-medium text-[#ECEAE4] hover:border-[#C95B34]"
            >
              <span className="font-mono-label tracking-wider uppercase">
                {drawerOpen ? "Đóng [ESC]" : "Mục lục [⌘K]"}
              </span>
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span
                  className={`block h-0.5 w-4 bg-[#ECEAE4] transition-transform ${
                    drawerOpen ? "translate-y-[3px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-3 self-end bg-[#C95B34] transition-transform ${
                    drawerOpen ? "-translate-y-[3px] w-4 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Asymmetric Command Overlay */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Điều hướng DeepSI"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#2A2D2B] text-[#ECEAE4]"
        >
          <div className="wrap flex items-center justify-between py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C95B34] font-mono-label text-xs font-bold text-[#ECEAE4]">
                DS
              </span>
              <span className="font-display text-base font-bold">
                DeepSI — Vận hành hệ thống của bạn
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="btn-tactile min-h-[44px] cursor-pointer rounded-xl border border-[rgba(236,234,228,0.25)] px-4 py-2 font-mono-label text-xs text-[#ECEAE4] hover:border-[#C95B34]"
            >
              Đóng [ESC]
            </button>
          </div>

          <div className="wrap grid flex-1 items-center gap-10 py-6 lg:grid-cols-12">
            <nav
              aria-label="Điều hướng chính"
              className="flex flex-col gap-3 lg:col-span-7"
            >
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.index}
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setDrawerOpen(false)}
                  className="group flex items-baseline justify-between gap-4 border-b border-[rgba(236,234,228,0.12)] py-4 transition-colors hover:border-[#C95B34]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-label text-xs text-[#C95B34]">
                      {item.index}
                    </span>
                    <div>
                      <div className="font-display text-2xl font-semibold tracking-tight text-[#ECEAE4] transition-transform group-hover:translate-x-1 sm:text-3xl">
                        {item.label}
                      </div>
                      <p className="mt-1 text-sm text-[#B6B9B4]">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-mono-label text-sm text-[#B6B9B4] transition-colors group-hover:text-[#C95B34]">
                    →
                  </span>
                </a>
              ))}
            </nav>

            <div className="hidden flex-col justify-between rounded-2xl border border-[rgba(236,234,228,0.12)] bg-[#363D3A] p-8 lg:col-span-5 lg:flex">
              <div>
                <span className="font-mono-label text-xs uppercase tracking-widest text-[#C95B34]">
                  Trạm truy cập nhanh
                </span>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-[#ECEAE4]">
                  {NAV_ITEMS[hoveredIdx].label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B6B9B4]">
                  {NAV_ITEMS[hoveredIdx].desc}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[rgba(236,234,228,0.12)] pt-6">
                <img
                  src={NAV_ITEMS[hoveredIdx].sticker}
                  alt=""
                  className="h-24 w-24 object-contain"
                />
                <a
                  href="#login-station"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-tactile inline-flex min-h-[44px] items-center rounded-xl bg-[#C95B34] px-5 py-3 text-sm font-semibold text-[#ECEAE4]"
                >
                  Vào cổng đăng nhập →
                </a>
              </div>
            </div>
          </div>

          <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(236,234,228,0.12)] py-4 font-mono-label text-xs text-[#B6B9B4]">
            <span>Hỗ trợ: Google · Facebook · GitHub · Email Workspace</span>
            <span>Thư viện kỹ năng mở 0đ · Tùy biến mọi phòng ban</span>
          </div>
        </div>
      )}

      {/* Bottom Floating Dock when scrolled past the Hero */}
      {showFloatingRail && !drawerOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4">
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl border border-[rgba(236,234,228,0.16)] bg-[#2A2D2B]/95 p-1.5 text-xs text-[#ECEAE4] shadow-lg backdrop-blur-md">
            <a
              href="#departments"
              className="min-h-[36px] rounded-xl px-3 py-2 text-[#B6B9B4] transition-colors hover:bg-[#363D3A] hover:text-[#ECEAE4]"
            >
              Phòng ban
            </a>
            <a
              href="#open-skills"
              className="hidden min-h-[36px] rounded-xl px-3 py-2 text-[#B6B9B4] transition-colors hover:bg-[#363D3A] hover:text-[#ECEAE4] sm:inline-flex sm:items-center"
            >
              Kỹ năng mở
            </a>
            <a
              href="#platforms-cost"
              className="hidden min-h-[36px] rounded-xl px-3 py-2 text-[#B6B9B4] transition-colors hover:bg-[#363D3A] hover:text-[#ECEAE4] sm:inline-flex sm:items-center"
            >
              Kết nối & Chi phí
            </a>
            <a
              href="#login-station"
              className="btn-tactile inline-flex min-h-[36px] items-center rounded-xl bg-[#C95B34] px-4 py-2 font-semibold text-[#ECEAE4]"
            >
              {isLoggedIn ? "Về Dashboard" : "Đăng nhập ngay ↑"}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
