import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "아잉수달의 파이썬 함수 스튜디오 🦦 | Created by 곽아인",
  description:
    "귀여운 수달 튜터 아잉수달과 함께 조개 가공 공장, 매개변수, return, 리스트·딕셔너리까지 눈으로 보고 퀴즈로 익히는 파이썬 함수 인터랙티브 웹앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Jua&family=Noto+Sans+KR:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-cyan-200 selection:text-cyan-950">
        {children}
      </body>
    </html>
  );
}
