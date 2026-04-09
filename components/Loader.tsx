"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-night"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.2, delay: 0.9 }}
      style={{ pointerEvents: "none" }}
      onAnimationComplete={() => setVisible(false)}
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          className="h-20 w-20 rounded-2xl border border-white/20 bg-holo bg-[length:200%_200%] shadow-holo animate-holo-shift"
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        />
        <p className="text-sm uppercase tracking-[0.35em] text-white/70">
          <span className="text-holo">CDPS Togo</span>
        </p>
      </div>
    </motion.div>
  );
}
