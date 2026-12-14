import { useEffect, useState } from "react";
import { useLocation } from "react-router";

/**
 * Indique si au moins un élément correspondant au sélecteur est visible à l'écran.
 * Les éléments sont recherchés à nouveau à chaque changement de page.
 */
export function useIsAnyInView(selector: string): boolean {
  const { pathname } = useLocation();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    setInView(false);
    if (elements.length === 0) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setInView(visible.size > 0);
    });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [selector, pathname]);

  return inView;
}
