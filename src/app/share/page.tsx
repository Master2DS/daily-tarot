import { redirect } from "next/navigation";
import type { Metadata } from "next";

interface SharePageProps {
  searchParams: Promise<{
    cards?: string;
    message?: string;
    category?: string;
  }>;
}

export async function generateMetadata({
  searchParams,
}: SharePageProps): Promise<Metadata> {
  const params = await searchParams;
  const cards = params.cards || "오늘의 타로";
  const message = params.message || "별빛타로에서 카드를 뽑아보세요";
  const category = params.category || "daily";

  const ogParams = new URLSearchParams({ cards, message, category });
  const ogImageUrl = `/api/og?${ogParams.toString()}`;

  return {
    title: `${cards} - 별빛타로`,
    description: `✨ ${message}`,
    openGraph: {
      title: `${cards} - 별빛타로`,
      description: `✨ ${message}`,
      type: "website",
      locale: "ko_KR",
      siteName: "별빛타로",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `별빛타로 - ${cards}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cards} - 별빛타로`,
      description: `✨ ${message}`,
      images: [ogImageUrl],
    },
  };
}

export default async function SharePage({ searchParams }: SharePageProps) {
  const params = await searchParams;
  const cards = params.cards || "";
  const message = params.message || "";
  const category = params.category || "daily";

  // 공유 링크로 들어온 사용자는 랜딩으로 보냄
  // 단, OG 크롤러는 이 페이지의 메타태그만 읽고 감
  redirect(`/?ref=share&category=${category}`);
}
