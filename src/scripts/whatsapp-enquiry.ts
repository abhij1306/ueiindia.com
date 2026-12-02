import { buildMessage } from "@/lib/whatsapp";

const panel = document.querySelector<HTMLDialogElement>("#wa-panel");
const form = document.querySelector<HTMLFormElement>("#wa-form");
const close = document.querySelector<HTMLButtonElement>("#wa-close");

if (panel && form && close) {
  // Without script the launcher is a plain WhatsApp link. With it, the link opens the panel.
  for (const trigger of document.querySelectorAll<HTMLElement>("[data-whatsapp-open]")) {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      panel.showModal();
    });
  }

  close.addEventListener("click", () => panel.close());
  panel.addEventListener("click", (event) => {
    if (event.target === panel) panel.close();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const fields = Object.fromEntries(
      [...data.entries()].map(([key, value]) => [key, String(value).trim()]),
    );
    const url = `https://wa.me/${form.dataset.number}?text=${encodeURIComponent(buildMessage(fields))}`;
    panel.close();
    window.open(url, "_blank", "noopener");
  });
}
