"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { animals } from "@/data/animals";
import { useLanguage } from "@/context/LanguageContext";
import AnimalCard from "./AnimalCard";

export default function FeaturedSection() {
  const { lang } = useLanguage();
  const featured = animals.slice(0, 6);

  return (
    <section className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
              {lang === "id" ? "Bertemu Mereka" : "Meet Them"}
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-forest-50 leading-tight">
              {lang === "id" ? (
                <>
                  Penghuni <span className="italic text-gradient-earth">Sanctuary</span>
                </>
              ) : (
                <>
                  Sanctuary <span className="italic text-gradient-earth">Residents</span>
                </>
              )}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 text-forest-100 hover:text-forest-50 text-sm font-medium"
            >
              <span className="link-underline">
                {lang === "id" ? "Lihat semua hewan" : "View all animals"}
              </span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((animal, i) => (
            <AnimalCard key={animal.id} animal={animal} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
