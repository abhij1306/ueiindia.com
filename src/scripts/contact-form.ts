const form = document.querySelector<HTMLFormElement>("#enquiry-form");
const status = document.querySelector<HTMLElement>("#enquiry-status");

type Field = HTMLInputElement | HTMLTextAreaElement;

function isValid(field: Field) {
  const value = field.value.trim();
  if (!value) return false;
  if (field.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  return true;
}

function setError(field: Field, invalid: boolean) {
  const error = document.querySelector<HTMLElement>(`#${field.id}-error`);
  field.setAttribute("aria-invalid", String(invalid));
  if (invalid) field.setAttribute("aria-describedby", `${field.id}-error`);
  else field.removeAttribute("aria-describedby");
  if (error) error.hidden = !invalid;
}

if (form && status) {
  const required = Array.from(form.querySelectorAll<Field>("[required]"));

  for (const field of required) {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") setError(field, !isValid(field));
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = required.filter((field) => !isValid(field));
    for (const field of required) setError(field, invalid.includes(field));
    if (invalid.length > 0) {
      invalid[0].focus();
      return;
    }

    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const subject = `Enquiry: ${value("product")} (${value("company") || value("name")})`;
    const body = [
      `Name: ${value("name")}`,
      `Company: ${value("company")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone")}`,
      `Product: ${value("product")}`,
      "",
      value("message"),
    ].join("\n");

    status.hidden = false;
    status.focus({ preventScroll: true });
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

export {};
