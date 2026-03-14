"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 pt-16 pb-10 text-center">
      {/* 별빛 장식 */}
      <motion.div
        className="absolute top-8 left-1/4 h-1 w-1 rounded-full bg-accent-gold"
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-20 right-1/3 h-1.5 w-1.5 rounded-full bg-primary-light"
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute top-12 right-1/4 h-1 w-1 rounded-full bg-accent-rose"
        animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
      />

      <motion.h1
        className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="bg-gradient-to-r from-primary-light via-accent-gold to-accent-rose bg-clip-text text-transparent">
          별빛타로
        </span>
      </motion.h1>

      <motion.p
        className="mb-2 text-lg text-muted sm:text-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        오늘, 별이 당신에게 전하는 메시지
      </motion.p>

      <motion.p
        className="text-sm text-muted/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        매일 무료로 타로 카드 1장을 뽑아보세요
      </motion.p>
    </section>
  );
}
