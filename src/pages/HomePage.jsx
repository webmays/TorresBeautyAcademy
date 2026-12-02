import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { HeroSection } from "../components/sections/HeroSection";
import { ProceduresSection } from "../components/sections/ProceduresSection";
import { AboutSection } from "../components/sections/AboutSection";
import { CourseSection } from "../components/sections/CourseSection";
import { SalonSection } from "../components/sections/SalonSection";
import { CasesSection } from "../components/sections/CasesSection";
import { CrossSellSection } from "../components/sections/CrossSellSection";
import { ImagesSection } from "../components/sections/ImagesSection";
import { LocationSection } from "../components/sections/LocationSection";
import { FinalCtaSection } from "../components/sections/FinalCtaSection";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useSmoothScroll } from "../context/SmoothScrollContext";

export function HomePage() {
  const containerRef = useRef(null);
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();

  useScrollReveal(containerRef);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          scrollTo(el, -40);
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.hash, scrollTo]);

  return (
    <main ref={containerRef} id="main-content">
      <HeroSection />
      <ProceduresSection />
      <CasesSection />
      <AboutSection />
      <CourseSection />
      <SalonSection />
      <CrossSellSection />
      <ImagesSection />
      <LocationSection />
      <FinalCtaSection />
    </main>
  );
}
