import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "카드 뽑기 - 별빛타로",
  description: "3장의 타로 카드를 뽑고 AI 점술사의 해석을 받아보세요.",
  openGraph: {
    title: "카드 뽑기 - 별빛타로",
    description: "3장의 타로 카드를 뽑고 AI 점술사의 해석을 받아보세요.",
  },
};

export default function ReadingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
