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
