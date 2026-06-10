"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Animal } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import { getStatusColor } from "@/lib/utils";

const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), {
  ssr: false,
});

interface Props {
  animals: Animal[];
  focusedSlug?: string;
}

export default function WorldMap({ animals, focusedSlug }: Props) {
  const { lang } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [icons, setIcons] = useState<Record<string, any>>({});

  useEffect(() => {
    setMounted(true);

    import("leaflet").then((L) => {
      const newIcons: Record<string, any> = {};
      const statusColors: Record<string, string> = {
        CR: "#ef4444",
        EN: "#f97316",
        VU: "#eab308",
        NT: "#3b82f6",
        EW: "#a855f7",
      };

      Object.entries(statusColors).forEach(([status, color]) => {
        newIcons[status] = L.divIcon({
          className: "custom-marker",
          html: `<div class="marker-dot" style="background:${color};color:${color}"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
          popupAnchor: [0, -10],
        });
      });
      setIcons(newIcons);
    });
  }, []);

  if (!mounted) {
    return (
      <div className="h-[600px] rounded-3xl bg-forest-900/40 animate-pulse" />
    );
  }

  const focused = focusedSlug
    ? animals.find((a) => a.slug === focusedSlug)
    : null;
  const center: [number, number] = focused ? focused.coordinates : [10, 30];
  const zoom = focused ? 5 : 2;

  return (
    <div className="rounded-3xl overflow-hidden ring-1 ring-forest-800/40 shadow-2xl shadow-forest-950/50">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        style={{ height: "70vh", minHeight: "500px", width: "100%" }}
        worldCopyJump={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        {animals.map((animal) => {
          const icon = icons[animal.status];
          if (!icon) return null;
          const colors = getStatusColor(animal.status);
          return (
            <Marker
              key={animal.id}
              position={animal.coordinates}
              icon={icon}
            >
              <Popup>
                <div className="min-w-[240px]">
                  <div className="relative h-32 -m-3 mb-3 rounded-t-lg overflow-hidden">
                    <img
                      src={animal.image}
                      alt={animal.name[lang]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950 to-transparent" />
                    <span
                      className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-bold rounded-full ${colors.bg} ${colors.text} ring-1 ${colors.ring}`}
                    >
                      {animal.status}
                    </span>
                  </div>
                  <p className="text-[10px] uppercase tracking-wider text-moss-300 italic mb-1">
                    {animal.scientificName}
                  </p>
                  <h4 className="font-display text-xl text-forest-50 leading-tight mb-2">
                    {animal.name[lang]}
                  </h4>
                  <p className="text-xs text-forest-100/70 mb-2">
                    {animal.region[lang]}
                  </p>
                  <p className="text-xs text-forest-200/60 mb-3">
                    {animal.population}{" "}
                    {lang === "id" ? "tersisa" : "remaining"}
                  </p>
                  <a
                    href={`/animals/${animal.slug}`}
                    className="inline-block text-xs px-3 py-1.5 rounded-full bg-gradient-to-r from-forest-400 to-moss-400 text-forest-950 font-semibold no-underline"
                    style={{ color: "#0d1f12", textDecoration: "none" }}
                  >
                    {t(lang, "map", "viewDetails")} →
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
