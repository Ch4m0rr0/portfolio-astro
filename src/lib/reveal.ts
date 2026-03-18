type RevealOptions = {
  rootMargin?: string;
  threshold?: number;
};

export function initReveal(options: RevealOptions = {}) {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    {
      rootMargin: options.rootMargin ?? "0px 0px -10% 0px",
      threshold: options.threshold ?? 0.12,
    }
  );

  for (const el of els) io.observe(el);
}

