import { useEffect } from "react";

const SELECTOR = [
  ".procedures-head",
  ".results-head",
  ".courses-header-centered",
  ".salon-header-centered",
  ".images-header-centered",
  ".procedure-card",
  ".results-item",
  ".course-band-item",
  ".salon-portrait-card",
  ".upcoming-course-card",
  ".about-photo",
  ".about-content",
  ".cross-sell-card",
  ".final-cta-content",
  ".reveal"
].join(", ");

const STAGGER_GROUPS = [".procedures-track", ".results-gallery", ".courses-bands-list", ".salon-gallery-grid", ".cross-sell-grid"];

function applyStaggerDelay(el) {
  const group = el.closest(STAGGER_GROUPS.join(", "));
  if (!group) return;
  const siblings = Array.from(group.children).filter((c) => c.matches(SELECTOR));
  const index = siblings.indexOf(el);
  if (index > 0) {
    el.style.setProperty("--reveal-delay", `${Math.min(index * 90, 450)}ms`);
  }
}

export function useScrollReveal(containerRef) {
  useEffect(() => {
    const scope = containerRef?.current || document;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealImmediately = (el) => el.setAttribute("data-revealed", "instant");

    let observer = null;
    if (!reduceMotion) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-revealed", "");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
    }

    const register = (el) => {
      if (el.hasAttribute("data-revealed")) return;
      applyStaggerDelay(el);
      if (reduceMotion) {
        revealImmediately(el);
        return;
      }
      if (el.closest(".procedures-track")) {
        requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("data-revealed", "")));
        return;
      }
      observer.observe(el);
    };

    scope.querySelectorAll(SELECTOR).forEach(register);

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches(SELECTOR)) register(node);
          node.querySelectorAll?.(SELECTOR).forEach(register);
        });
      }
    });
    mutationObserver.observe(scope, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, [containerRef]);
}
