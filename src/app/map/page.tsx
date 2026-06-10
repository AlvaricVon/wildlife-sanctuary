"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { animals } from "@/data/animals";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import { ConservationStatus } from "@/lib/types";
import WorldMap from "@/components/WorldMap";

const STATUS_COLORS = [
  { code: "CR" as ConservationStatus, color: "#ef4444" },
  { code: "EN" as ConservationStatus, color: "#f97316" },
  { code: "VU" as ConservationStatus, color: "#eab308" },
  { code: "NT" as ConservationStatus, color: "#3b82f6" },
];

function MapPageInner() {
  const { lang } = useLanguage();
  const params = useSearchParams();
  const focus = params?.get("focus") || undefined;
  const [activeStatuses, setActiveStatuses] = useState<Set<ConservationStatus>>(
    new Set(STATUS_COLORS.map((s) => s.code))
  );

  const filtered = animals.filter((a) => activeStatuses.has(a.status));

  const toggleStatus = (status: ConservationStatus) => {
    setActiveStatuses((prev) => {
      const next = new Set(prev);
      if (next.has(status)) next.delete(status);
      else next.add(status);
      return next;
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
            {lang === "id" ? "Peta Habitat" : "Habitat Map"}
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-forest-50 leading-tight mb-4">
            {lang === "id" ? (
              <>
                Dunia mereka,{" "}
                <span className="italic text-gradient-earth">terpetakan</span>.
              </>
            ) : (
              <>
                Their world, <span className="italic text-gradient-earth">mapped</span>.
              </>
            )}
          </h1>
          <p className="text-forest-100/70 text-lg">{t(lang, "map", "subtitle")}</p>
        </motion.div>

        {/* Legend / filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-4 mb-6 flex flex-wrap items-center gap-3 justify-center"
        >
          <span className="text-xs uppercase tracking-wider text-forest-200/70 mr-2">
            {lang === "id" ? "Filter Status" : "Status Filter"}:
          </span>
          {STATUS_COLORS.map(({ code, color }) => {
            const active = activeStatuses.has(code);
            return (
              <button
                key={code}
                onClick={() => toggleStatus(code)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? "bg-forest-800/60 text-forest-50 ring-1 ring-forest-600/40"
                    : "bg-forest-950/40 text-forest-300/40 opacity-60"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: color }}
                />
                {code} — {t(lang, "status", code)}
              </button>
            );
          })}
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <WorldMap animals={filtered} focusedSlug={focus} />
        </motion.div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATUS_COLORS.map(({ code, color }) => {
            const count = animals.filter((a) => a.status === code).length;
            return (
              <div
                key={code}
                className="glass rounded-2xl p-5 text-center"
              >
                <div
                  className="w-3 h-3 rounded-full mx-auto mb-2"
                  style={{ background: color }}
                />
                <div className="font-display text-3xl text-forest-50">{count}</div>
                <div className="text-[10px] uppercase tracking-wider text-forest-200/70 mt-1">
                  {t(lang, "status", code)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <MapPageInner />
    </Suspense>
  );
}
