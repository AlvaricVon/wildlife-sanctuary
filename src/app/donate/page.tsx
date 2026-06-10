"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Check, Sparkles, Award, BookOpen, TreePine } from "lucide-react";
import { animals } from "@/data/animals";
import { useLanguage } from "@/context/LanguageContext";
import { useAdoption } from "@/context/AdoptionContext";
import { t } from "@/lib/i18n";
import StatusBadge from "@/components/StatusBadge";

export default function DonatePage() {
  const { lang } = useLanguage();
  const { adopt, isAdopted, adoptions, totalContribution } = useAdoption();
  const [justAdopted, setJustAdopted] = useState<string | null>(null);

  const handleAdopt = (animalId: string, amount: number) => {
    adopt(animalId, amount);
    setJustAdopted(animalId);
    setTimeout(() => setJustAdopted(null), 3000);
  };

  const benefits = [
    { icon: Award, key: "benefit1" },
    { icon: BookOpen, key: "benefit2" },
    { icon: Sparkles, key: "benefit3" },
    { icon: TreePine, key: "benefit4" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Heart
            size={48}
            className="mx-auto text-red-400 mb-6"
            fill="rgba(248,113,113,0.2)"
          />
          <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
            {lang === "id" ? "Dukungan Anda Penting" : "Your Support Matters"}
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-forest-50 leading-tight mb-4">
            {lang === "id" ? (
              <>
                Adopsi <span className="italic text-gradient-earth">Virtual</span>
              </>
            ) : (
              <>
                Virtual <span className="italic text-gradient-earth">Adoption</span>
              </>
            )}
          </h1>
          <p className="text-forest-100/70 text-lg">{t(lang, "donate", "subtitle")}</p>
        </motion.div>

        {/* Your adoptions */}
        {adoptions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-strong rounded-3xl p-8 mb-16"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl text-forest-50">
                  {t(lang, "donate", "yourAdoptions")}
                </h2>
                <p className="text-sm text-forest-200/70 mt-1">
                  {adoptions.length} {lang === "id" ? "spesies didukung" : "species supported"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wider text-moss-300 mb-1">
                  {t(lang, "donate", "totalSupport")}
                </p>
                <p className="font-display text-4xl text-gradient-earth">
                  ${totalContribution}
                  <span className="text-sm text-forest-200/70 ml-1">
                    /{t(lang, "donate", "perMonth")}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {adoptions.map((a) => {
                const animal = animals.find((an) => an.id === a.animalId);
                if (!animal) return null;
                return (
                  <div
                    key={a.animalId}
                    className="flex items-center gap-3 glass-light rounded-full pl-1 pr-4 py-1"
                  >
                    <img
                      src={animal.image}
                      alt={animal.name[lang]}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-sm text-forest-100">{animal.name[lang]}</span>
                    <Heart size={12} className="text-red-400" fill="currentColor" />
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl text-forest-50 text-center mb-10">
            {t(lang, "donate", "benefits")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map(({ icon: Icon, key }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:bg-forest-800/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-forest-400 to-moss-500 flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-forest-950" size={20} />
                </div>
                <p className="text-sm text-forest-100/80 leading-relaxed">
                  {t(lang, "donate", key)}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Adoption Cards */}
        <div>
          <h2 className="font-display text-3xl text-forest-50 mb-8 text-center">
            {lang === "id" ? "Pilih Hewan untuk Diadopsi" : "Choose an Animal to Adopt"}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {animals.map((animal, i) => {
              const adopted = isAdopted(animal.id);
              return (
                <motion.div
                  key={animal.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                  className="glass rounded-3xl overflow-hidden ring-1 ring-forest-800/40 group hover:ring-forest-500/40 transition-all"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={animal.image}
                      alt={animal.name[lang]}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={animal.status} size="sm" showLabel={false} />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-forest-50 mb-1">
                      {animal.name[lang]}
                    </h3>
                    <p className="text-xs text-forest-200/70 italic mb-4">
                      {animal.scientificName}
                    </p>

                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-moss-300">
                          {lang === "id" ? "Donasi mulai" : "Starting from"}
                        </p>
                        <p className="font-display text-3xl text-forest-50">
                          ${animal.adoptionPrice}
                          <span className="text-xs text-forest-200/70">
                            /{t(lang, "donate", "perMonth")}
                          </span>
                        </p>
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      {adopted ? (
                        <motion.button
                          key="adopted"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          disabled
                          className="w-full py-3 rounded-full bg-forest-800/40 text-forest-200 font-semibold flex items-center justify-center gap-2 cursor-default"
                        >
                          <Check size={16} />
                          {lang === "id" ? "Telah Diadopsi" : "Adopted"}
                        </motion.button>
                      ) : (
                        <motion.button
                          key="adopt"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          onClick={() => handleAdopt(animal.id, animal.adoptionPrice)}
                          className="w-full py-3 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-forest-500/30 transition-all hover:scale-[1.02]"
                        >
                          <Heart size={16} />
                          {t(lang, "donate", "adoptNow")}
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Success toast */}
      <AnimatePresence>
        {justAdopted && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-2xl px-6 py-4 flex items-center gap-3 shadow-2xl shadow-forest-950/50"
          >
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
              <Check className="text-green-400" size={18} />
            </div>
            <p className="text-sm text-forest-50 font-medium">
              {t(lang, "donate", "success")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
