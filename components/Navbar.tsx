"use client";

import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-brand-night/55 backdrop-blur-xl"
    >
      <div className="section-container flex h-20 items-center justify-between">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="text-base font-semibold tracking-wide md:text-lg">
            <span className="text-holo">Collège de Paris Supérieur</span>{" "}
            <span className="text-white/90">— Togo</span>
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.28em] text-white/60 group-hover:text-white/75">
            École française au Togo • Lomé
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition hover:text-brand-electric",
                pathname === link.href && "text-brand-electric"
              )}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-white/20 p-2"
            aria-label="Ouvrir le menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-brand-night/95 md:hidden">
          <div className="section-container flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm",
                  pathname === link.href && "text-brand-electric"
                )}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.header>
  );
}
