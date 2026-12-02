for (const deck of document.querySelectorAll<HTMLElement>("[data-deck]")) {
  const items = Array.from(deck.querySelectorAll<HTMLAnchorElement>("[data-deck-item]"));
  const cards = Array.from(deck.querySelectorAll<HTMLAnchorElement>("[data-deck-card]"));
  let active = 0;
  let intent: number | undefined;

  const show = (index: number) => {
    if (index === active) return;
    active = index;
    for (const [i, item] of items.entries()) {
      if (i === index) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    }
    // Position in the stack: 0 is the lifted card, then the ones that follow it in the list.
    for (const [i, card] of cards.entries()) {
      card.dataset.pos = String((i - index + cards.length) % cards.length);
    }
  };

  for (const [index, item] of items.entries()) {
    // A short pause so sweeping the pointer down the list does not flick through every card.
    item.addEventListener("pointerenter", () => {
      window.clearTimeout(intent);
      intent = window.setTimeout(() => show(index), 90);
    });
    item.addEventListener("pointerleave", () => window.clearTimeout(intent));
    item.addEventListener("focus", () => show(index));
  }

  // A card behind the front one comes forward on click. The front card is a normal link.
  for (const [index, card] of cards.entries()) {
    card.addEventListener("click", (event) => {
      if (index === active) return;
      event.preventDefault();
      show(index);
    });
  }
}

export {};
