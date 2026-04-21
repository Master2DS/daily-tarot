import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "오늘의 카드를 이미 뽑았어요 - 별빛타로",
  description: "내일 자정에 새로운 카드를 뽑을 수 있어요. 내일 또 만나요!",
  openGraph: {
    title: "오늘의 카드를 이미 뽑았어요 - 별빛타로",
    description: "내일 자정에 새로운 카드를 뽑을 수 있어요.",
  },
};

export default function LimitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
