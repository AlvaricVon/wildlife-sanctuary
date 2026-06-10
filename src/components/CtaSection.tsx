"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CtaSection() {
  const { lang } = useLanguage();

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=2400&q=85"
          alt="Wildlife"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/70 to-forest-950" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Heart className="mx-auto text-red-400 mb-6" size={48} fill="rgba(248,113,113,0.2)" />
          <h2 className="font-display text-4xl md:text-6xl text-forest-50 leading-tight mb-6">
            {lang === "id" ? (
              <>
                Jadilah bagian dari{" "}
                <span className="italic text-gradient-earth">kisah ini</span>
              </>
            ) : (
              <>
                Become part of <span className="italic text-gradient-earth">this story</span>
              </>
            )}
          </h2>
          <p className="text-lg text-forest-100/80 max-w-2xl mx-auto mb-10">
            {lang === "id"
              ? "Adopsi virtual sekarang dan kontribusi Anda akan langsung mendukung upaya konservasi nyata di lapangan."
              : "Virtually adopt now and your contribution directly supports real conservation efforts in the field."}
          </p>
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold hover:shadow-2xl hover:shadow-forest-500/40 hover:scale-105 transition-all"
          >
            {lang === "id" ? "Adopsi Virtual Sekarang" : "Adopt Virtually Now"}
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
