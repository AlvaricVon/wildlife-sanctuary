import Hero from "@/components/Hero";
import StatsCounter from "@/components/StatsCounter";
import FeaturedSection from "@/components/FeaturedSection";
import StorySection from "@/components/StorySection";
import CtaSection from "@/components/CtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsCounter />
      <FeaturedSection />
      <StorySection />
      <CtaSection />
    </>
  );
}
