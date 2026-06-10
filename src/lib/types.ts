export type Language = "id" | "en";

export type ConservationStatus =
  | "CR" // Critically Endangered
  | "EN" // Endangered
  | "VU" // Vulnerable
  | "NT" // Near Threatened
  | "EW"; // Extinct in the Wild

export interface Bilingual {
  id: string;
  en: string;
}

export interface Animal {
  id: string;
  slug: string;
  name: Bilingual;
  scientificName: string;
  status: ConservationStatus;
  population: string;
  habitat: Bilingual;
  region: Bilingual;
  continent: "Asia" | "Africa" | "Europe" | "North America" | "South America" | "Oceania" | "Antarctica";
  coordinates: [number, number]; // [lat, lng]
  threats: Bilingual[];
  diet: Bilingual;
  lifespan: string;
  weight: string;
  description: Bilingual;
  funFacts: Bilingual[];
  image: string;
  gallery: string[];
  adoptionPrice: number; // virtual price in USD
}
