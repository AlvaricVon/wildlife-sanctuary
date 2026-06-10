"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Leaf, Heart, Globe, BookOpen, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

export default function AboutPage() {
  const { lang } = useLanguage();

  const values = [
    {
      icon: Leaf,
      title: { id: "Konservasi", en: "Conservation" },
      text: {
        id: "Setiap spesies adalah benang dalam jalinan kehidupan. Kami hadir untuk menjaga jalinan itu tetap utuh.",
        en: "Every species is a thread in the web of life. We exist to keep that web intact.",
      },
    },
    {
      icon: BookOpen,
      title: { id: "Edukasi", en: "Education" },
      text: {
        id: "Pengetahuan adalah langkah pertama menuju kepedulian. Kami menyajikan kisah-kisah satwa langka dengan cara yang menyentuh.",
        en: "Knowledge is the first step toward caring. We bring stories of rare animals to life in a way that resonates.",
      },
    },
    {
      icon: Heart,
      title: { id: "Empati", en: "Empathy" },
      text: {
        id: "Di balik setiap nama ilmiah ada makhluk hidup dengan keluarga, naluri, dan hak untuk hidup.",
        en: "Behind every scientific name is a living being with family, instinct, and the right to exist.",
      },
    },
    {
      icon: Globe,
      title: { id: "Aksi Global", en: "Global Action" },
      text: {
        id: "Krisis kepunahan adalah krisis global. Solusinya juga harus global — dimulai dari kesadaran setiap individu.",
        en: "The extinction crisis is global. The solution must be too — starting from each individual's awareness.",
      },
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
            {lang === "id" ? "Tentang Sanctuary" : "About the Sanctuary"}
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-forest-50 leading-tight mb-6">
            {lang === "id" ? (
              <>
                Sebuah usaha kecil untuk{" "}
                <span className="italic text-gradient-earth">dunia yang kita pinjam</span>.
              </>
            ) : (
              <>
                A small effort for{" "}
                <span className="italic text-gradient-earth">the world we borrow</span>.
              </>
            )}
          </h1>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-[3rem] p-10 md:p-16 grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
              {t(lang, "about", "mission")}
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-forest-50 leading-tight mb-6">
              {lang === "id"
                ? "Menghadirkan keajaiban yang nyaris hilang."
                : "Bringing back wonders nearly lost."}
            </h2>
            <p className="text-forest-100/80 leading-relaxed text-lg">
              {t(lang, "about", "missionText")}
            </p>
          </div>
          <div className="aspect-square rounded-[3rem] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1605552055839-fae8b0f33e2c?w=1200&q=85"
              alt="Mission"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl text-forest-50">
            {lang === "id" ? (
              <>
                Apa yang kami{" "}
                <span className="italic text-gradient-earth">percayai</span>
              </>
            ) : (
              <>
                What we <span className="italic text-gradient-earth">believe</span>
              </>
            )}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass rounded-3xl p-8 flex gap-6 hover:bg-forest-800/30 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-forest-400 to-moss-500 flex items-center justify-center">
                    <Icon className="text-forest-950" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-2xl text-forest-50 mb-3">
                    {val.title[lang]}
                  </h3>
                  <p className="text-forest-100/80 leading-relaxed">
                    {val.text[lang]}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-[3rem] p-12 md:p-16 text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl text-forest-50 leading-tight mb-6">
            {lang === "id"
              ? "Bergabunglah dengan perjalanan ini."
              : "Join this journey."}
          </h2>
          <p className="text-forest-100/80 text-lg mb-10 max-w-2xl mx-auto">
            {lang === "id"
              ? "Setiap kunjungan, setiap pelajaran, setiap adopsi virtual — semuanya adalah suara untuk mereka yang tidak bisa berbicara."
              : "Every visit, every lesson, every virtual adoption — all are voices for those who cannot speak."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/gallery"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold hover:shadow-lg hover:shadow-forest-500/40 hover:scale-105 transition-all flex items-center gap-2"
            >
              {lang === "id" ? "Mulai Jelajahi" : "Start Exploring"}
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/donate"
              className="px-8 py-4 rounded-full glass-light text-forest-50 font-semibold hover:bg-forest-700/40 transition-all flex items-center gap-2"
            >
              <Heart size={18} />
              {lang === "id" ? "Adopsi Virtual" : "Adopt Virtually"}
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
