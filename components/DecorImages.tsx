 "use client";

import { useEffect, useState } from "react";

const decorImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv1lBandMZFnEFLEiuTHLEx4kfhwzP0cZ3PA&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBguDb9Bop6bkYxKNT2enLoNvylZcoHgMxCA&s"
] as const;

export default function DecorImages() {
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false);

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const id =
      w.requestIdleCallback?.(() => setReady(true), { timeout: 1500 }) ??
      window.setTimeout(() => setReady(true), 250);

    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id as number);
      else window.clearTimeout(id as number);
    };
  }, []);

  if (!ready) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img
        src={decorImages[0]}
        alt=""
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className={[
          "absolute -left-24 top-20 h-[420px] w-[420px] rotate-6 rounded-[48px] object-cover opacity-[0.07] blur-[0.5px] mix-blend-screen",
          reducedMotion ? "" : "animate-float"
        ].join(" ")}
        style={{ willChange: "transform" }}
      />
      <img
        src={decorImages[1]}
        alt=""
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className={[
          "absolute -right-28 bottom-10 h-[460px] w-[460px] -rotate-6 rounded-[48px] object-cover opacity-[0.07] blur-[0.5px] mix-blend-screen",
          reducedMotion ? "" : "animate-float"
        ].join(" ")}
        style={{ animationDelay: "0.8s", willChange: "transform" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.10),transparent_58%)] opacity-40" />
    </div>
  );
}
