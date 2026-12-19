"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Anima al hacer scroll: todo elemento con `data-reveal` aparece subiendo suavemente
 * cuando entra en pantalla. `data-reveal-delay="1".."5"` escalona elementos vecinos.
 * Sin JavaScript o con movimiento reducido, el contenido se muestra normal.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    document
      .querySelectorAll("[data-reveal]:not(.is-visible)")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
