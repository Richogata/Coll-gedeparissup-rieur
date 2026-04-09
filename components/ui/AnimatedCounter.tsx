"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export default function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1800, bounce: 0 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    const unsub = spring.on("change", () => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(spring.get())}${suffix}`;
      }
    });
    return unsub;
  }, [spring, suffix]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6 shadow-holo"
    >
      <div ref={ref} className="text-holo text-4xl font-semibold">0{suffix}</div>
      <p className="mt-2 text-sm text-brand-soft">{label}</p>
    </motion.div>
  );
}
