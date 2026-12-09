import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "배움ON | 매일 한 걸음, 스스로 배우는 힘",
  description: "초등학교 6학년을 위한 국어·영어·수학 학습 공간",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
