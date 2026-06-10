"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface Adoption {
  animalId: string;
  date: string;
  amount: number;
}

interface AdoptionContextValue {
  adoptions: Adoption[];
  adopt: (animalId: string, amount: number) => void;
  isAdopted: (animalId: string) => boolean;
  totalContribution: number;
}

const AdoptionContext = createContext<AdoptionContextValue | undefined>(undefined);

export function AdoptionProvider({ children }: { children: ReactNode }) {
  const [adoptions, setAdoptions] = useState<Adoption[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("adoptions");
      if (stored) {
        try {
          setAdoptions(JSON.parse(stored));
        } catch {}
      }
    }
  }, []);

  const adopt = (animalId: string, amount: number) => {
    setAdoptions((prev) => {
      const existing = prev.find((a) => a.animalId === animalId);
      if (existing) return prev;
      const next = [...prev, { animalId, amount, date: new Date().toISOString() }];
      if (typeof window !== "undefined") {
        localStorage.setItem("adoptions", JSON.stringify(next));
      }
      return next;
    });
  };

  const isAdopted = (animalId: string) =>
    adoptions.some((a) => a.animalId === animalId);

  const totalContribution = adoptions.reduce((sum, a) => sum + a.amount, 0);

  return (
    <AdoptionContext.Provider value={{ adoptions, adopt, isAdopted, totalContribution }}>
      {children}
    </AdoptionContext.Provider>
  );
}

export function useAdoption() {
  const ctx = useContext(AdoptionContext);
  if (!ctx) throw new Error("useAdoption must be used within AdoptionProvider");
  return ctx;
}
