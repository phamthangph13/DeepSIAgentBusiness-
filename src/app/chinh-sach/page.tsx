import Link from "next/link";

export default function PolicyPage() {
  return (
    <div className="min-h-screen bg-[#E5E3DC] text-[#1E201F]">
      <header className="border-b border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] py-5">
        <div className="wrap flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2A2D2B] font-mono-label text-xs font-bold text-[#ECEAE4]">
              DS
            </span>
            <span className="font-display text-lg font-bold">
              DeepSI — Chính sách &amp; Điều khoản
            </span>
          </Link>
          <Link
            href="/"
            className="btn-tactile min-h-[40px] rounded-xl bg-[#2A2D2B] px-4 py-2 text-xs font-semibold text-[#ECEAE4] hover:bg-[#C95B34]"
          >
            ← Quay lại Đăng nhập
          </Link>
        </div>
      </header>

      <main className="wrap grid gap-10 py-14 lg:grid-cols-12">
        <article className="space-y-6 rounded-3xl border border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] p-8 lg:col-span-6">
          <span className="font-mono-label text-xs uppercase tracking-widest text-[#C95B34]">
            01 / Chính sách bảo mật
          </span>
          <h1 className="font-display text-3xl font-bold">
            Bảo vệ dữ liệu vận hành &amp; tài khoản OAuth
          </h1>
          <div className="space-y-4 text-sm leading-relaxed text-[#383B38]">
            <p>
              <strong>Thông tin đăng nhập:</strong> Khi sử dụng Google, Facebook,
              GitHub hoặc Email, DeepSI chỉ thu thập tên, email và mã định danh
              phiên để xác thực tài khoản vào đúng Workspace của bạn.
            </p>
            <p>
              <strong>Quyền sở hữu dữ liệu kinh doanh:</strong> Toàn bộ kịch bản
              Marketing, dữ liệu khách hàng CSKH, sổ sách Kế toán và kỹ năng tùy
              biến thuộc quyền sở hữu tuyệt đối của người dùng.
            </p>
            <p>
              <strong>Cam kết bảo mật AI:</strong> Dữ liệu nội bộ và token nền
              tảng liên kết được mã hóa, không dùng để huấn luyện mô hình AI
              công khai cho bên thứ ba.
            </p>
          </div>
        </article>

        <article className="space-y-6 rounded-3xl border border-[rgba(30,32,31,0.14)] bg-[#DEDBD3] p-8 lg:col-span-6">
          <span className="font-mono-label text-xs uppercase tracking-widest text-[#3B7A75]">
            02 / Điều khoản sử dụng
          </span>
          <h2 className="font-display text-3xl font-bold">
            Quy tắc sử dụng thư viện mở &amp; liên kết kênh
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-[#383B38]">
            <p>
              <strong>Thư viện kỹ năng mở miễn phí:</strong> Mọi kỹ năng công
              khai trên DeepSI được phép sao chép, chỉnh sửa và tích hợp không
              giới hạn cho quy trình của doanh nghiệp, hộ kinh doanh, Affiliate,
              Blogger hay Agency.
            </p>
            <p>
              <strong>Tùy biến riêng cho khách hàng:</strong> Kỹ năng được cấu
              hình riêng cho từng Workspace được bảo vệ độc lập theo phân quyền
              tài khoản.
            </p>
            <p>
              <strong>Tuân thủ nền tảng liên kết:</strong> Người dùng cam kết sử
              dụng AI Agent đúng quy định của các sàn TMĐT, mạng xã hội và pháp
              luật hiện hành.
            </p>
          </div>
        </article>
      </main>
    </div>
  );
}
