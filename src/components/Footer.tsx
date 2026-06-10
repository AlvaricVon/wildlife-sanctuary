"use client";

import Link from "next/link";
import { Leaf, Github, Instagram, Twitter, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="relative mt-32 border-t border-forest-800/40">
      <div className="absolute inset-0 bg-leaf-pattern opacity-30" />
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest-400 to-moss-600 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-forest-950" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-display text-2xl text-forest-50">
                  Wildlife Sanctuary
                </h3>
                <p className="text-xs text-moss-300 tracking-[0.2em] uppercase">
                  Virtual Conservation Tour
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-forest-200/70 leading-relaxed italic font-display text-lg">
              "{t(lang, "footer", "tagline")}"
            </p>
          </div>

          <div>
            <h4 className="text-forest-50 font-semibold mb-4 text-sm uppercase tracking-wider">
              {t(lang, "footer", "explore")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/gallery" className="text-forest-200/70 hover:text-forest-50 transition-colors link-underline">
                  {t(lang, "nav", "gallery")}
                </Link>
              </li>
              <li>
                <Link href="/map" className="text-forest-200/70 hover:text-forest-50 transition-colors link-underline">
                  {t(lang, "nav", "map")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-forest-200/70 hover:text-forest-50 transition-colors link-underline">
                  {t(lang, "nav", "about")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-forest-50 font-semibold mb-4 text-sm uppercase tracking-wider">
              {t(lang, "footer", "connect")}
            </h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-forest-200 hover:text-forest-50 hover:bg-forest-700/40 transition-all"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-forest-200 hover:text-forest-50 hover:bg-forest-700/40 transition-all"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass-light flex items-center justify-center text-forest-200 hover:text-forest-50 hover:bg-forest-700/40 transition-all"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-forest-800/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-forest-300/60">
            © {new Date().getFullYear()} Wildlife Sanctuary. {t(lang, "footer", "rights")}
          </p>
          <p className="text-xs text-forest-300/60 flex items-center gap-1">
            {lang === "id" ? "Dibuat dengan" : "Made with"}{" "}
            <Heart size={12} className="text-red-400 fill-red-400/50" />{" "}
            {lang === "id" ? "untuk alam" : "for nature"}
          </p>
        </div>
      </div>
    </footer>
  );
}
