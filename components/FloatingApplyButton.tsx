"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FloatingApplyButton() {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.1 }}
      className="fixed bottom-5 right-5 z-50"
    >
      <Link
        href="/admission"
        className="btn-holo animate-pulse-glow rounded-full px-5 py-3 text-sm font-semibold text-white transition hover:scale-105"
      >
        Inscription campus
      </Link>
    </motion.div>
  );
}
