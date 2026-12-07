import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeepSI — Vận hành hệ thống của bạn",
  description:
    "Nền tảng AI Agent cho mọi phòng ban: Marketing, Content, Kế toán, Sales, CSKH. Thư viện kỹ năng mở miễn phí, tùy biến linh hoạt và kết nối trực tiếp đa nền tảng.",
  openGraph: {
    title: "DeepSI — Vận hành hệ thống của bạn",
    description:
      "Một hệ thống, đủ mọi phòng ban AI. Chi phí nhẹ cho doanh nghiệp, hộ kinh doanh, Affiliate, Blogger và Agency.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-type="software">
      <body className="antialiased selection:bg-[#C95B34] selection:text-[#ECEAE4]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#2A2D2B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#ECEAE4] focus:outline-none focus:ring-2 focus:ring-[#C95B34]"
        >
          Chuyển đến nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
