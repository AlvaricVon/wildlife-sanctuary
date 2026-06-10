"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t(lang, "nav", "home") },
    { href: "/gallery", label: t(lang, "nav", "gallery") },
    { href: "/map", label: t(lang, "nav", "map") },
    { href: "/donate", label: t(lang, "nav", "donate") },
    { href: "/about", label: t(lang, "nav", "about") },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div
        className={cn(
          "transition-all duration-500",
          scrolled ? "glass-strong" : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-forest-400 to-moss-600 flex items-center justify-center shadow-lg shadow-forest-500/30 group-hover:scale-110 transition-transform">
              <Leaf className="w-5 h-5 text-forest-950" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl text-forest-50 font-semibold tracking-wide">
                Wildlife
              </span>
              <span className="text-[10px] text-moss-300 tracking-[0.2em] uppercase">
                Sanctuary
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-forest-100/80 hover:text-forest-50 transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-moss-300 group-hover:w-1/2 transition-all duration-300" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Link
              href="/donate"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-forest-500 to-moss-500 text-forest-950 text-sm font-semibold hover:shadow-lg hover:shadow-forest-500/40 transition-all hover:scale-105"
            >
              {t(lang, "nav", "donate")}
            </Link>
          </div>

          <button
            className="md:hidden text-forest-100 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-strong border-t border-forest-700/30"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-forest-100 hover:text-forest-50 border-b border-forest-800/30"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex items-center justify-between">
                <LanguageSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
