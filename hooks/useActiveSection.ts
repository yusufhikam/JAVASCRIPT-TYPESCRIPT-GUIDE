"use client";

import useGuideStore from "@/store/useGuideStore";
import { useEffect } from "react";

/**
 * Watches section elements via IntersectionObserver and updates
 * the active section in the global store as the user scrolls.
 */
export function useActiveSection(sectionIds: string[]) {
  const setActiveSection = useGuideStore((s) => s.setActiveSection);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const handleIntersect =
      (id: string) => (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        });
      };

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(handleIntersect(id), {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      });

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sectionIds, setActiveSection]);
}
