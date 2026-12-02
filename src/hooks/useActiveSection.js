import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { useSmoothScroll } from "../context/SmoothScrollContext";

const DOM_SECTIONS = [
  "hero",
  "procedimentos",
  "resultados",
  "sobre",
  "cursos",
  "avaliacoes",
  "localizacao",
  "contato"
];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("");
  const location = useLocation();
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    let rafId = null;

    const checkActiveSection = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 180) {
        setActiveSection("");
        return;
      }

      if (windowHeight + scrollY >= docHeight - 80) {
        setActiveSection("localizacao");
        return;
      }

      const triggerLine = Math.min(220, windowHeight * 0.35);

      let matchedId = "";

      for (const id of DOM_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          matchedId = id;
        }
      }

      setActiveSection(matchedId === "hero" || matchedId === "" ? "" : matchedId === "contato" ? "localizacao" : matchedId);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkActiveSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    if (lenis) {
      lenis.on("scroll", handleScroll);
    }

    checkActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (lenis) {
        lenis.off("scroll", handleScroll);
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [location.pathname, lenis]);

  return activeSection;
}
