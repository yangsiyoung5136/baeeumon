import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "배움ON | 매일 한 걸음, 스스로 배우는 힘",
  description: "초등학교 6학년을 위한 무료 국어·영어·수학 학습 공간. 회원가입 없이 문제를 풀고 학습 기록을 내 기기에 저장할 수 있어요.",
  metadataBase: new URL("https://baeeumon.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: { title: "배움ON | 초등 6학년 무료 학습", description: "국어·영어·수학을 스스로 공부하는 무료 학습 공간", url: "https://baeeumon.vercel.app", siteName: "배움ON", locale: "ko_KR", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
