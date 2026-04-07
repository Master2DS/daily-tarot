import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0c0a1a",
};

export const metadata: Metadata = {
  title: "별빛타로 - 오늘의 무료 타로 카드 뽑기 | AI 타로 해석",
  description:
    "매일 아름다운 타로 카드를 뽑고 AI 점술사의 해석을 받아보세요. 오늘의 운세, 연애운, 취업운, 금전운을 무료로 확인하세요.",
  keywords: ["타로", "무료 타로", "오늘의 타로", "AI 타로", "운세", "타로 카드"],
  openGraph: {
    title: "별빛타로 - 오늘의 무료 타로 카드 뽑기",
    description: "매일 아름다운 타로 카드를 뽑고 AI 점술사의 해석을 받아보세요.",
    type: "website",
    locale: "ko_KR",
    siteName: "별빛타로",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=BM+Kirang+Haerang&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-starlight antialiased">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
