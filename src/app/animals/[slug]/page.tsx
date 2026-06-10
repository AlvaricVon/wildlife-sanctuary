"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Users,
  Utensils,
  Clock,
  Weight,
  AlertTriangle,
  Sparkles,
  Heart,
  ExternalLink,
} from "lucide-react";
import { getAnimalBySlug, getRelatedAnimals } from "@/data/animals";
import { useLanguage } from "@/context/LanguageContext";
import { useAdoption } from "@/context/AdoptionContext";
import { t } from "@/lib/i18n";
import StatusBadge from "@/components/StatusBadge";
import AnimalCard from "@/components/AnimalCard";
import { notFound } from "next/navigation";

export default function AnimalDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const animal = getAnimalBySlug(slug);
  const { lang } = useLanguage();
  const { adopt, isAdopted } = useAdoption();

  if (!animal) {
    notFound();
  }

  const related = getRelatedAnimals(animal.id);
  const adopted = isAdopted(animal.id);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src={animal.image}
          alt={animal.name[lang]}
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-forest-950/60" />

        <div className="absolute inset-0 flex items-end pb-16">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-forest-200 hover:text-forest-50 text-sm mb-6 group"
              >
                <ArrowLeft
                  size={16}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                {t(lang, "animal", "backToGallery")}
              </Link>

              <div className="flex items-center gap-3 mb-4">
                <StatusBadge status={animal.status} />
              </div>

              <p className="text-sm uppercase tracking-[0.25em] text-moss-300 mb-3 italic font-display">
                {animal.scientificName}
              </p>
              <h1 className="font-display text-5xl md:text-7xl text-forest-50 leading-none mb-6">
                {animal.name[lang]}
              </h1>

              <div className="flex flex-wrap gap-6 text-sm text-forest-100/80">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-moss-300" />
                  <span>{animal.region[lang]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-moss-300" />
                  <span>
                    {animal.population} {lang === "id" ? "tersisa" : "remaining"}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-moss-300 mb-3">
                {t(lang, "animal", "description")}
              </p>
              <h2 className="font-display text-3xl text-forest-50 mb-6">
                {lang === "id" ? "Mengenal lebih dekat" : "A closer look"}
              </h2>
              <p className="text-forest-100/80 leading-relaxed text-lg">
                {animal.description[lang]}
              </p>
            </motion.div>

            {/* Threats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-3xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-500/15 ring-1 ring-red-500/30 flex items-center justify-center">
                  <AlertTriangle size={18} className="text-red-300" />
                </div>
                <h3 className="font-display text-2xl text-forest-50">
                  {t(lang, "animal", "threats")}
                </h3>
              </div>
              <ul className="space-y-3">
                {animal.threats.map((threat, i) => (
                  <li key={i} className="flex items-start gap-3 text-forest-100/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                    <span>{threat[lang]}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Fun Facts */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-earth-400/15 ring-1 ring-earth-400/30 flex items-center justify-center">
                  <Sparkles size={18} className="text-earth-300" />
                </div>
                <h3 className="font-display text-2xl text-forest-50">
                  {t(lang, "animal", "funFacts")}
                </h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {animal.funFacts.map((fact, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="glass-light rounded-2xl p-6 hover:bg-forest-800/30 transition-colors"
                  >
                    <div className="font-display text-3xl text-earth-300 mb-2">
                      0{i + 1}
                    </div>
                    <p className="text-sm text-forest-100/80 leading-relaxed">
                      {fact[lang]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Gallery */}
            {animal.gallery.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="font-display text-2xl text-forest-50 mb-6">
                  {lang === "id" ? "Galeri" : "Gallery"}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {animal.gallery.slice(1).map((img, i) => (
                    <div
                      key={i}
                      className="aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-forest-800/40"
                    >
                      <img
                        src={img}
                        alt={animal.name[lang]}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-strong rounded-3xl p-8 sticky top-28 space-y-6"
            >
              <h3 className="font-display text-2xl text-forest-50 border-b border-forest-700/40 pb-4">
                {lang === "id" ? "Profil Cepat" : "Quick Facts"}
              </h3>

              <SidebarItem
                icon={<Users size={16} />}
                label={t(lang, "animal", "population")}
                value={animal.population}
              />
              <SidebarItem
                icon={<MapPin size={16} />}
                label={t(lang, "animal", "habitat")}
                value={animal.habitat[lang]}
              />
              <SidebarItem
                icon={<Utensils size={16} />}
                label={t(lang, "animal", "diet")}
                value={animal.diet[lang]}
              />
              <SidebarItem
                icon={<Clock size={16} />}
                label={t(lang, "animal", "lifespan")}
                value={animal.lifespan}
              />
              <SidebarItem
                icon={<Weight size={16} />}
                label={t(lang, "animal", "weight")}
                value={animal.weight}
              />

              {/* Adopt button */}
              <div className="pt-4 border-t border-forest-700/40">
                {adopted ? (
                  <div className="text-center py-4">
                    <Heart
                      size={28}
                      className="mx-auto text-red-400 mb-2"
                      fill="rgba(248,113,113,0.4)"
                    />
                    <p className="text-sm text-forest-50 font-semibold">
                      {lang === "id" ? "Telah Diadopsi" : "Adopted"}
                    </p>
                    <p className="text-xs text-forest-200/70 mt-1">
                      {lang === "id"
                        ? "Terima kasih atas dukungan Anda"
                        : "Thank you for your support"}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-4">
                      <p className="text-xs uppercase tracking-wider text-moss-300 mb-1">
                        {t(lang, "animal", "adopt")}
                      </p>
                      <div className="font-display text-4xl text-forest-50">
                        ${animal.adoptionPrice}
                        <span className="text-sm text-forest-200/70 ml-1">
                          /{t(lang, "donate", "perMonth")}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => adopt(animal.id, animal.adoptionPrice)}
                      className="w-full py-3 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-forest-500/30 transition-all hover:scale-[1.02]"
                    >
                      <Heart size={16} />
                      {t(lang, "donate", "adoptNow")}
                    </button>
                  </>
                )}
              </div>

              <Link
                href={`/map?focus=${animal.slug}`}
                className="block text-center text-sm text-forest-200 hover:text-forest-50 link-underline pt-2"
              >
                {t(lang, "animal", "viewOnMap")} →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 border-t border-forest-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-4xl text-forest-50 mb-12">
            {t(lang, "animal", "related")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r, i) => (
              <AnimalCard key={r.id} animal={r} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-moss-300 mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <p className="text-forest-50 text-sm leading-relaxed">{value}</p>
    </div>
  );
}
