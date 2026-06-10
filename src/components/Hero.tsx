"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Compass, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

export default function Hero() {
  const { lang } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1551972873-b7e8754e8e26?w=2400&q=85"
          alt="Forest sanctuary"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/60 via-forest-950/40 to-forest-950" />
        <div className="absolute inset-0 hero-vignette" />
      </div>

      {/* Floating decorative leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-forest-500/20 blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-10 w-40 h-40 rounded-full bg-moss-500/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 right-1/3 w-24 h-24 rounded-full bg-earth-400/15 blur-3xl animate-float" style={{ animationDelay: "4s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-moss-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] text-forest-100">
            {t(lang, "hero", "badge")}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-forest-50 leading-[1.05] tracking-tight mb-8"
        >
          {lang === "id" ? (
            <>
              Saksikan{" "}
              <span className="italic text-gradient-earth">Keajaiban</span>
              <br />
              yang Hampir Hilang
            </>
          ) : (
            <>
              Witness <span className="italic text-gradient-earth">Wonders</span>
              <br />
              Almost Lost
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-forest-100/80 leading-relaxed mb-10"
        >
          {t(lang, "hero", "subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/gallery"
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-forest-500/40 hover:scale-105 transition-all"
          >
            <Compass size={18} />
            {t(lang, "hero", "cta")}
            <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </Link>
          <Link
            href="/map"
            className="px-8 py-4 rounded-full glass-light text-forest-50 font-semibold flex items-center gap-2 hover:bg-forest-700/40 transition-all"
          >
            <MapPin size={18} />
            {t(lang, "hero", "secondary")}
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-forest-200/60">
          <span className="text-[10px] uppercase tracking-[0.3em]">
            {lang === "id" ? "Gulir" : "Scroll"}
          </span>
          <ArrowDown size={16} className="animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
