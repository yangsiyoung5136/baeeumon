import "./globals.css";

export const metadata = {
  title: "배움ON | 매일 자라는 공부 습관",
  description: "초등학교 6학년을 위한 무료 국어·영어·수학 학습 공간"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}