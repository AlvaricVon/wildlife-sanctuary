import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { ConservationStatus } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusColor(status: ConservationStatus): {
  bg: string;
  text: string;
  ring: string;
  glow: string;
} {
  switch (status) {
    case "CR":
      return {
        bg: "bg-red-500/15",
        text: "text-red-300",
        ring: "ring-red-500/30",
        glow: "shadow-red-500/30",
      };
    case "EN":
      return {
        bg: "bg-orange-500/15",
        text: "text-orange-300",
        ring: "ring-orange-500/30",
        glow: "shadow-orange-500/30",
      };
    case "VU":
      return {
        bg: "bg-yellow-500/15",
        text: "text-yellow-300",
        ring: "ring-yellow-500/30",
        glow: "shadow-yellow-500/30",
      };
    case "NT":
      return {
        bg: "bg-blue-500/15",
        text: "text-blue-300",
        ring: "ring-blue-500/30",
        glow: "shadow-blue-500/30",
      };
    case "EW":
      return {
        bg: "bg-purple-500/15",
        text: "text-purple-300",
        ring: "ring-purple-500/30",
        glow: "shadow-purple-500/30",
      };
  }
}
