const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Drawings marked "view" are drawn in the first time they are seen.
const drawings = Array.from(document.querySelectorAll<SVGElement>('.drawing[data-draw="view"]'));
if (reducedMotion || !("IntersectionObserver" in window)) {
  for (const drawing of drawings) drawing.removeAttribute("data-draw");
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-draw", "run");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.35 },
  );
  for (const drawing of drawings) {
    drawing.setAttribute("data-draw", "pending");
    observer.observe(drawing);
  }
}

for (const rail of document.querySelectorAll<HTMLElement>("[data-rail]")) {
  const track = rail.querySelector<HTMLElement>("[data-rail-track]");
  const prev = rail.querySelector<HTMLButtonElement>("[data-rail-prev]");
  const next = rail.querySelector<HTMLButtonElement>("[data-rail-next]");
  if (!track || !prev || !next) continue;

  const step = () => {
    const card = track.querySelector<HTMLElement>("li");
    return card ? card.offsetWidth + 16 : track.clientWidth;
  };
  const sync = () => {
    const end = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= end;
    rail.toggleAttribute("data-at-end", track.scrollLeft >= end);
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  next.addEventListener("click", () => track.scrollBy({ left: step() }));
  track.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  sync();
}

export {};
