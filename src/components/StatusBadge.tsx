"use client";

import { ConservationStatus } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import { getStatusColor, cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface Props {
  status: ConservationStatus;
  size?: "sm" | "md";
  showLabel?: boolean;
}

export default function StatusBadge({ status, size = "md", showLabel = true }: Props) {
  const { lang } = useLanguage();
  const colors = getStatusColor(status);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium ring-1 backdrop-blur",
        colors.bg,
        colors.text,
        colors.ring,
        size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
      )}
    >
      <AlertTriangle size={size === "sm" ? 10 : 12} />
      <span className="font-bold tracking-wider">{status}</span>
      {showLabel && (
        <>
          <span className="opacity-50">·</span>
          <span>{t(lang, "status", status)}</span>
        </>
      )}
    </span>
  );
}
