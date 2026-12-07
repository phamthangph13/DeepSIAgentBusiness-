import { COST_COMPARISON, PLATFORMS } from "@/data/deepsi-content";

export function PlatformsCostSection() {
  return (
    <section
      id="platforms-cost"
      className="bg-[#363D3A] py-20 text-[#ECEAE4] lg:py-24"
    >
      <div className="wrap">
        {/* Top Part: Asymmetrical 4/8 Integration Showcase */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono-label text-xs uppercase tracking-widest text-[#C95B34]">
              04 / Kết nối Đa nền tảng
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#ECEAE4] sm:text-4xl">
              Cắm thẳng vào nơi tiền và khách đang chảy về.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B6B9B4] sm:text-base">
              Không copy-paste thủ công qua lại giữa 10 tab. Agent của bạn đọc
              tín hiệu trực tiếp từ Social Media, Sàn thương mại điện tử và Kênh
              chăm sóc khách hàng.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <img
                src="/stickers/auto-24-7.png"
                alt="Auto 24/7 Decal"
                className="h-20 w-20 -rotate-3 object-contain"
              />
              <img
                src="/stickers/paper-plane.png"
                alt="Paper Plane Sticker"
                className="h-16 w-16 rotate-6 object-contain"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            {PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="card-lift flex flex-col justify-between rounded-2xl border border-[rgba(236,234,228,0.14)] bg-[#2A2D2B] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECEAE4] p-2">
                    <img
                      src={platform.icon}
                      alt={platform.name}
                      className="h-6 w-6 object-contain"
                    />
                  </div>
                  <span className="rounded-full bg-[#363D3A] px-2.5 py-0.5 font-mono-label text-[10px] text-[#B6B9B4]">
                    {platform.group}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="font-display text-sm font-bold text-[#ECEAE4]">
                    {platform.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#B6B9B4]">
                    {platform.syncAction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Part: Asymmetrical 7/5 Cost Optimization */}
        <div className="mt-20 grid items-center gap-10 border-t border-[rgba(236,234,228,0.14)] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[rgba(236,234,228,0.16)] bg-[#2A2D2B]">
              <div className="grid grid-cols-12 border-b border-[rgba(236,234,228,0.12)] bg-[#1E201F]/40 px-5 py-3.5 font-mono-label text-[11px] uppercase tracking-wider text-[#B6B9B4]">
                <div className="col-span-5">Hạng mục vận hành</div>
                <div className="col-span-3">Cách truyền thống</div>
                <div className="col-span-4 text-[#C95B34]">Với DeepSI</div>
              </div>

              {COST_COMPARISON.map((row) => (
                <div
                  key={row.item}
                  className="grid grid-cols-12 items-center gap-2 border-b border-[rgba(236,234,228,0.08)] px-5 py-4 text-xs last:border-b-0 sm:text-sm"
                >
                  <div className="col-span-5 font-medium text-[#ECEAE4]">
                    {row.item}
                  </div>
                  <div className="col-span-3 text-[#B6B9B4]">
                    {row.traditional}
                  </div>
                  <div className="col-span-4 font-semibold text-[#ECEAE4]">
                    <span className="inline-block rounded-lg bg-[#3B7A75]/25 px-2.5 py-1 text-xs text-[#9CD3CD]">
                      {row.deepsi}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="font-mono-label text-xs uppercase tracking-widest text-[#C95B34]">
              Bài toán Chi phí Toàn bộ Máy
            </span>
            <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-[#ECEAE4]">
              Vận hành đủ phòng ban với mức giá ai cũng kham nổi.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#B6B9B4]">
              Dù bạn là cá nhân làm Affiliate, Blogger solo, hộ kinh doanh gia
              đình hay doanh nghiệp đang tối ưu biên lợi nhuận — DeepSI giữ chi
              phí vận hành ở mức tối thiểu mà không cắt giảm đầu việc.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#login-station"
                className="btn-tactile inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C95B34] px-6 py-3 text-sm font-semibold text-[#ECEAE4] hover:bg-[#B34D29]"
              >
                <span>Đăng nhập & chạy thử miễn phí</span>
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
