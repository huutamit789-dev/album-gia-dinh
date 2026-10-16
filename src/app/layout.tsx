import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Album Kỷ Niệm Gia Đình & Sự Kiện Cao Cấp",
  description: "Lưu giữ từng khoảnh khắc & đám cưới dòng họ. Hệ thống lưu trữ ảnh kỷ niệm gia đình cao cấp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`h-full ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="h-full flex flex-col bg-[#fbf8f6] dark:bg-[#121215] text-slate-800 dark:text-slate-100 antialiased transition-colors duration-300 font-sans">
        {children}
      </body>
    </html>
  );
}
