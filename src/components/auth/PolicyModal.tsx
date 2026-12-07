"use client";

import { useEffect } from "react";

export type PolicyTab = "privacy" | "terms";

export function PolicyModal({
  open,
  activeTab,
  onTabChange,
  onClose,
  onAccept,
}: {
  open: boolean;
  activeTab: PolicyTab;
  onTabChange: (tab: PolicyTab) => void;
  onClose: () => void;
  onAccept: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Điều khoản sử dụng và Chính sách bảo mật DeepSI"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E201F]/70 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[rgba(236,234,228,0.16)] bg-[#E5E3DC] text-[#1E201F] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onTabChange("privacy")}
              className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "privacy"
                  ? "bg-[#2A2D2B] text-[#ECEAE4]"
                  : "bg-[#E5E3DC] text-[#1E201F] hover:bg-[#CECBC1]"
              }`}
            >
              Chính sách bảo mật
            </button>
            <button
              type="button"
              onClick={() => onTabChange("terms")}
              className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "terms"
                  ? "bg-[#2A2D2B] text-[#ECEAE4]"
                  : "bg-[#E5E3DC] text-[#1E201F] hover:bg-[#CECBC1]"
              }`}
            >
              Điều khoản sử dụng
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border border-[rgba(30,32,31,0.18)] px-3 py-1.5 font-mono-label text-xs text-[#1E201F] hover:border-[#C95B34]"
          >
            Đóng [ESC]
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#383B38]">
          {activeTab === "privacy" ? (
            <>
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#C95B34]">
                  Chính sách Bảo mật Dữ liệu · DeepSI
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#1E201F]">
                  Quyền riêng tư cho dữ liệu vận hành của bạn
                </h3>
              </div>

              <section className="space-y-2">
                <h4 className="font-display text-base font-bold text-[#1E201F]">
                  1. Dữ liệu chúng tôi tiếp nhận khi bạn đăng nhập
                </h4>
                <p>
                  Khi bạn đăng nhập qua <strong>Google, Facebook, GitHub</strong>{" "}
                  hoặc Email, DeepSI chỉ tiếp nhận thông tin định danh cơ bản
                  (tên hiển thị, địa chỉ email, ảnh đại diện) để khởi tạo và bảo
                  vệ không gian làm việc (Workspace) của riêng bạn.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-display text-base font-bold text-[#1E201F]">
                  2. Dữ liệu kinh doanh &amp; kênh kết nối
                </h4>
                <p>
                  Tin nhắn CSKH, dữ liệu đơn hàng sàn TMĐT, sổ sách kế toán,
                  nội dung bài đăng và kỹ năng tùy biến (Custom Skills) thuộc{" "}
                  <strong>toàn quyền sở hữu của bạn</strong>. DeepSI mã hóa kết
                  nối API/token và cam kết{" "}
                  <strong>
                    không dùng dữ liệu nội bộ của khách hàng để huấn luyện mô
                    hình AI công khai
                  </strong>
                  .
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-display text-base font-bold text-[#1E201F]">
                  3. Quyền kiểm soát, ngắt kết nối và xóa dữ liệu
                </h4>
                <p>
                  Bạn có thể thu hồi quyền kết nối với Google, Facebook, GitHub,
                  Shopee, TikTok, Zalo OA hoặc yêu cầu xuất/xóa toàn bộ dữ liệu
                  Workspace bất kỳ lúc nào trong phần cài đặt hệ thống.
                </p>
              </section>
            </>
          ) : (
            <>
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-widest text-[#3B7A75]">
                  Điều khoản Sử dụng Hệ thống · DeepSI
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#1E201F]">
                  Quy định vận hành và thư viện kỹ năng mở
                </h3>
              </div>

              <section className="space-y-2">
                <h4 className="font-display text-base font-bold text-[#1E201F]">
                  1. Phạm vi tài khoản &amp; đối tượng sử dụng
                </h4>
                <p>
                  Tài khoản DeepSI phục vụ cho doanh nghiệp, hộ kinh doanh, cá
                  nhân, Affiliate, Blogger và Agency vận hành các phòng ban AI
                  hợp pháp. Người dùng chịu trách nhiệm bảo mật thông tin đăng
                  nhập và token kênh bán hàng đã liên kết.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-display text-base font-bold text-[#1E201F]">
                  2. Thư viện kỹ năng mở &amp; kỹ năng tùy biến
                </h4>
                <p>
                  Toàn bộ kỹ năng trong <strong>Thư viện kỹ năng mở</strong>{" "}
                  được cung cấp miễn phí để bạn sao chép, chỉnh sửa và áp dụng
                  vào quy trình nội bộ. Các kỹ năng bạn tự tùy biến hoặc đóng
                  gói cho khách hàng riêng sẽ được giữ ở chế độ riêng tư trong
                  Workspace của bạn trừ khi bạn chủ động chia sẻ ra cộng đồng.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-display text-base font-bold text-[#1E201F]">
                  3. Trách nhiệm nội dung &amp; tuân thủ nền tảng
                </h4>
                <p>
                  Khi kết nối tự động tới Social Media, Sàn TMĐT hoặc Kênh CSKH,
                  người dùng cần tuân thủ quy định cộng đồng và chính sách chống
                  spam của từng nền tảng liên kết.
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] px-6 py-4">
          <a
            href="/chinh-sach"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#555855] underline underline-offset-4 hover:text-[#1E201F]"
          >
            Mở ở trang riêng ↗
          </a>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] cursor-pointer rounded-xl border border-[rgba(30,32,31,0.18)] px-4 py-2 text-xs font-semibold text-[#1E201F]"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={() => {
                onAccept();
                onClose();
              }}
              className="btn-tactile min-h-[40px] cursor-pointer rounded-xl bg-[#C95B34] px-4 py-2 text-xs font-semibold text-[#ECEAE4] hover:bg-[#B34D29]"
            >
              Tôi đã đọc và đồng ý ✓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
