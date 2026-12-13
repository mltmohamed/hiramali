import { useEffect, useState } from "react";

/** Indique si la page a défilé au-delà d'un seuil (en pixels). */
export function useScrolledPast(threshold = 24): boolean {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    const update = () => setIsPast(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return isPast;
}
