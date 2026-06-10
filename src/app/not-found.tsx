"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { lang } = useLanguage();
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="font-display text-9xl text-gradient-earth mb-4">404</p>
        <h1 className="font-display text-3xl text-forest-50 mb-4">
          {lang === "id" ? "Tersesat di Hutan" : "Lost in the Forest"}
        </h1>
        <p className="text-forest-200/70 mb-8">
          {lang === "id"
            ? "Halaman yang kamu cari tidak dapat ditemukan. Mungkin ia bersembunyi di antara pepohonan."
            : "The page you're looking for cannot be found. Perhaps it's hiding among the trees."}
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold hover:shadow-lg hover:shadow-forest-500/30 transition-all hover:scale-105"
        >
          {lang === "id" ? "Kembali ke Beranda" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
}
