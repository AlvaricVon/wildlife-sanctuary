"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { Animal } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import StatusBadge from "./StatusBadge";

interface Props {
  animal: Animal;
  index?: number;
}

export default function AnimalCard({ animal, index = 0 }: Props) {
  const { lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.5) }}
    >
      <Link
        href={`/animals/${animal.slug}`}
        className="group relative block aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-forest-800/40 hover:ring-forest-400/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-forest-900/50"
      >
        {/* Image */}
        <div className="absolute inset-0">
          <img
            src={animal.image}
            alt={animal.name[lang]}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
        </div>

        {/* Status badge top-left */}
        <div className="absolute top-4 left-4 z-10">
          <StatusBadge status={animal.status} size="sm" showLabel={false} />
        </div>

        {/* Arrow top-right */}
        <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center text-forest-100 group-hover:bg-forest-400 group-hover:text-forest-950 group-hover:rotate-45 transition-all duration-500">
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </div>

        {/* Content bottom */}
        <div className="absolute inset-x-0 bottom-0 p-6 z-10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-moss-300 mb-1">
            {animal.scientificName}
          </p>
          <h3 className="font-display text-2xl text-forest-50 leading-tight mb-3 group-hover:text-gradient-earth transition-all">
            {animal.name[lang]}
          </h3>

          <div className="flex items-center gap-4 text-xs text-forest-200/80">
            <div className="flex items-center gap-1.5">
              <Users size={12} className="text-moss-300" />
              <span>{animal.population}</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <MapPin size={12} className="text-moss-300" />
              <span className="truncate">{t(lang, "continent", animal.continent)}</span>
            </div>
          </div>
        </div>

        {/* Hover overlay glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-tr from-forest-500/20 via-transparent to-earth-400/20" />
        </div>
      </Link>
    </motion.div>
  );
}
