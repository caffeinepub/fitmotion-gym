import { useEffect, useRef } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-scroll-in");
            entry.target.classList.remove("opacity-0-initial");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold },
    );

    const children = el.querySelectorAll(".reveal-item");
    for (const child of children) {
      child.classList.add("opacity-0-initial");
      observer.observe(child);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
