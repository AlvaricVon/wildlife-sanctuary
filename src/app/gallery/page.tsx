"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { animals } from "@/data/animals";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import { ConservationStatus } from "@/lib/types";
import AnimalCard from "@/components/AnimalCard";

const STATUSES: ConservationStatus[] = ["CR", "EN", "VU", "NT", "EW"];
const CONTINENTS = ["Asia", "Africa", "Europe", "North America", "South America", "Oceania"];

export default function GalleryPage() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ConservationStatus | "">("");
  const [continent, setContinent] = useState<string>("");

  const filtered = useMemo(() => {
    return animals.filter((a) => {
      const q = query.toLowerCase().trim();
      if (q) {
        const match =
          a.name.id.toLowerCase().includes(q) ||
          a.name.en.toLowerCase().includes(q) ||
          a.scientificName.toLowerCase().includes(q) ||
          a.region.id.toLowerCase().includes(q) ||
          a.region.en.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (status && a.status !== status) return false;
      if (continent && a.continent !== continent) return false;
      return true;
    });
  }, [query, status, continent]);

  const clearFilters = () => {
    setQuery("");
    setStatus("");
    setContinent("");
  };

  const hasFilters = query || status || continent;

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
            {lang === "id" ? "Galeri Spesies" : "Species Gallery"}
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-forest-50 leading-tight mb-4">
            {lang === "id" ? (
              <>
                Setiap <span className="italic text-gradient-earth">wajah</span>{" "}
                memiliki kisah.
              </>
            ) : (
              <>
                Every <span className="italic text-gradient-earth">face</span> tells a story.
              </>
            )}
          </h1>
          <p className="text-forest-100/70 text-lg">{t(lang, "gallery", "subtitle")}</p>
        </motion.div>
      </div>

      {/* Search & Filters */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-4 md:p-6"
        >
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-300/60"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(lang, "gallery", "search")}
                className="w-full pl-12 pr-12 py-3 bg-forest-950/40 border border-forest-700/40 rounded-xl text-forest-50 placeholder-forest-300/40 focus:outline-none focus:border-moss-400/60 focus:ring-2 focus:ring-moss-400/20 transition-all"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-300/60 hover:text-forest-100"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ConservationStatus | "")}
              className="px-4 py-3 bg-forest-950/40 border border-forest-700/40 rounded-xl text-forest-50 focus:outline-none focus:border-moss-400/60 cursor-pointer min-w-[180px]"
            >
              <option value="">{t(lang, "gallery", "allStatus")}</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s} — {t(lang, "status", s)}
                </option>
              ))}
            </select>

            {/* Continent Filter */}
            <select
              value={continent}
              onChange={(e) => setContinent(e.target.value)}
              className="px-4 py-3 bg-forest-950/40 border border-forest-700/40 rounded-xl text-forest-50 focus:outline-none focus:border-moss-400/60 cursor-pointer min-w-[180px]"
            >
              <option value="">{t(lang, "gallery", "allContinent")}</option>
              {CONTINENTS.map((c) => (
                <option key={c} value={c}>
                  {t(lang, "continent", c)}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="px-4 py-3 rounded-xl bg-forest-800/40 hover:bg-forest-700/60 text-forest-100 text-sm flex items-center gap-2 transition-colors"
              >
                <X size={16} />
                {lang === "id" ? "Reset" : "Clear"}
              </button>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-forest-200/70">
              <SlidersHorizontal size={14} />
              <span>
                <span className="text-forest-50 font-semibold">{filtered.length}</span>{" "}
                {t(lang, "gallery", "resultsCount")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <p className="text-forest-200/60 text-lg">
                {t(lang, "gallery", "noResults")}
              </p>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((animal, i) => (
                <AnimalCard key={animal.id} animal={animal} index={i} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
