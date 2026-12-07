export function BrandFooter() {
  return (
    <footer className="overflow-hidden border-t border-[rgba(30,32,31,0.14)] bg-[#2A2D2B] pt-14 pb-8 text-[#ECEAE4]">
      <div className="wrap">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#C95B34] font-mono-label text-xs font-bold text-[#ECEAE4]">
                DS
              </span>
              <span className="font-display text-lg font-bold">
                DeepSI — Vận hành hệ thống của bạn
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B6B9B4]">
              Hạ tầng AI Agent theo phòng ban dành cho doanh nghiệp, hộ kinh
              doanh, cá nhân, Affiliate, Blogger và Agency. Kho kỹ năng mở miễn
              phí, tùy biến tự do.
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono-label text-xs uppercase tracking-wider text-[#B6B9B4]">
              Khám phá
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#login-station"
                  className="text-[#ECEAE4] transition-colors hover:text-[#C95B34]"
                >
                  Cổng đăng nhập (Google / FB / GitHub)
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  className="text-[#ECEAE4] transition-colors hover:text-[#C95B34]"
                >
                  Hệ thống Phòng ban AI Agent
                </a>
              </li>
              <li>
                <a
                  href="#open-skills"
                  className="text-[#ECEAE4] transition-colors hover:text-[#C95B34]"
                >
                  Thư viện kỹ năng mở
                </a>
              </li>
              <li>
                <a
                  href="#platforms-cost"
                  className="text-[#ECEAE4] transition-colors hover:text-[#C95B34]"
                >
                  Kết nối kênh &amp; Chi phí
                </a>
              </li>
              <li>
                <a
                  href="/chinh-sach"
                  className="text-[#ECEAE4] transition-colors hover:text-[#C95B34]"
                >
                  Điều khoản &amp; Chính sách bảo mật
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="font-mono-label text-xs uppercase tracking-wider text-[#B6B9B4]">
              Sticker & Hệ sinh thái
            </div>
            <div className="mt-3 flex items-center gap-3">
              <img
                src="/stickers/sales-agent.png"
                alt="Sales Agent Sticker"
                className="h-14 w-14 object-contain"
              />
              <img
                src="/stickers/accounting-agent.png"
                alt="Accounting Agent Sticker"
                className="h-14 w-14 object-contain"
              />
              <img
                src="/stickers/open-skill.png"
                alt="Open Skill Decal"
                className="h-14 w-14 object-contain"
              />
            </div>
            <p className="mt-3 text-xs text-[#B6B9B4]">
              Biểu tượng nền tảng bên thứ ba thuộc quyền sở hữu của từng chủ
              thể tương ứng (CC0 / Simple Icons).
            </p>
          </div>
        </div>

        {/* Oversized Brand Statement Wordmark */}
        <div className="border-t border-[rgba(236,234,228,0.12)] pt-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div
              aria-hidden="true"
              className="font-display text-6xl font-bold leading-none tracking-tighter text-[#363D3A] select-none sm:text-8xl lg:text-[7.5rem]"
            >
              DeepSI.
            </div>
            <div className="font-mono-label text-xs text-[#B6B9B4]">
              © {new Date().getFullYear()} DeepSI Systems · Vận hành tinh gọn
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
