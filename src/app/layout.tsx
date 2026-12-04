import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./m1-v8.css";

export const metadata: Metadata = {
  title: "普火科技 · 企业 AI 数字手册",
  description:
    "普火科技数字宣传册 —— AI 客服、AI 获客、AI 销售转化、AI 漫剧与内容生成、企业定制 AI 解决方案。先验证、后付费。"
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-night text-white antialiased">{children}</body>
    </html>
  );
}
