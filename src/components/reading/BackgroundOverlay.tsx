"use client";

import { motion } from "framer-motion";

interface BackgroundOverlayProps {
  active: boolean;
}

export default function BackgroundOverlay({ active }: BackgroundOverlayProps) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 0.3 : 0 }}
      transition={{ duration: 0.4 }}
      style={{ zIndex: 5 }}
    />
  );
}
