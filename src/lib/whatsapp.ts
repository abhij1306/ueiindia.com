/** The first message, with only the lines the visitor filled in. */
export function buildMessage(fields: Record<string, string>) {
  const from = [fields.name, fields.company].filter(Boolean).join(", ");
  return [
    `Enquiry: ${fields.product || "General enquiry"}`,
    fields.quantity && `Quantity: ${fields.quantity}`,
    fields.drawings && `Drawings: ${fields.drawings}`,
    from && `From: ${from}`,
  ]
    .filter(Boolean)
    .join("\n");
}
