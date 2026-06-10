"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function StorySection() {
  const { lang } = useLanguage();

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-square rounded-[3rem] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200&q=85"
              alt="Wildlife"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
          </div>

          <div className="absolute -top-8 -right-8 w-48 h-48 rounded-[2rem] glass-strong p-6 hidden md:flex flex-col justify-between">
            <Sparkles className="text-moss-300" size={24} />
            <div>
              <p className="font-display text-3xl text-forest-50 leading-none">1M+</p>
              <p className="text-xs text-forest-200/70 mt-1">
                {lang === "id" ? "spesies terancam global" : "globally threatened species"}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-4">
            {lang === "id" ? "Kisah Kami" : "Our Story"}
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-forest-50 leading-tight mb-6">
            {lang === "id"
              ? "Sebuah sanctuary virtual untuk mereka yang tak bisa kau temui."
              : "A virtual sanctuary for those you can no longer meet."}
          </h2>
          <div className="space-y-4 text-forest-100/80 leading-relaxed text-lg">
            <p>
              {lang === "id"
                ? "Setiap dua puluh menit, satu spesies hilang dari dunia kita. Kita kehilangan keajaiban yang mungkin tidak akan pernah dilihat anak cucu kita."
                : "Every twenty minutes, one species disappears from our world. We lose wonders that our descendants may never see."}
            </p>
            <p>
              {lang === "id"
                ? "Wildlife Sanctuary lahir dari satu pertanyaan sederhana: bagaimana jika kita bisa mengunjungi mereka — bukan untuk mengganggu, tapi untuk memahami, mempelajari, dan akhirnya melindungi?"
                : "Wildlife Sanctuary was born from one simple question: what if we could visit them — not to disturb, but to understand, to learn, and ultimately to protect?"}
            </p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 mt-10 px-6 py-3 rounded-full glass-light text-forest-50 hover:bg-forest-700/40 transition-all group"
          >
            {lang === "id" ? "Pelajari lebih lanjut" : "Learn more"}
            <ArrowUpRight
              size={16}
              className="group-hover:rotate-45 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
