import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

const EASING = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const SmoothScrollContext = createContext({
  lenis: null,
  scrollTo: () => {}
});

export function SmoothScrollProvider({ children }) {
  const [lenisInstance, setLenisInstance] = useState(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      respectReducedMotion: false,
      duration: 1.45,
      easing: EASING,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.25,
      infinite: false
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (target, offset = -80) => {
    if (target === undefined || target === null) return;
    const lenis = lenisRef.current;
    const isNumber = typeof target === "number";

    if (lenis) {
      if (lenis.isStopped) lenis.start();
      lenis.scrollTo(target, {
        offset: isNumber ? 0 : offset,
        duration: isNumber ? 1.4 : 1.45,
        immediate: false,
        force: true,
        easing: EASING
      });
    } else if (isNumber) {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      const el = typeof target === "string" ? document.querySelector(target) : target;
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
