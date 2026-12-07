import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#E5E3DC] px-6 text-center text-[#1E201F]">
      <span className="font-mono-label text-xs uppercase tracking-widest text-[#C95B34]">
        404 — Không tìm thấy đường dẫn
      </span>
      <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        Trang bạn tìm không tồn tại
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#555855]">
        Quay lại trang chủ DeepSI để đăng nhập hoặc khám phá hệ thống AI Agent.
      </p>
      <Link
        href="/"
        className="btn-tactile mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#2A2D2B] px-5 py-2.5 text-sm font-semibold text-[#ECEAE4] hover:bg-[#C95B34]"
      >
        ← Về trang chủ DeepSI
      </Link>
    </main>
  );
}
