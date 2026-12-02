import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { ROLES } from "../../src/data/careers";
import { APPROVAL_DOCUMENTS } from "../../src/data/company";
import { PRODUCTS_POWER } from "../../src/data/products-power";
import { NAV_LINKS, SITE } from "../../src/data/site";
import { buildMessage } from "../../src/lib/whatsapp";

// products.ts imports images through Astro, so the image-free half is checked here and the
// built pages are checked by scripts/validate-build.mjs.
describe("product data", () => {
  it("has unique slugs and SEO fields within search limits", () => {
    expect(new Set(PRODUCTS_POWER.map((product) => product.slug)).size).toBe(PRODUCTS_POWER.length);
    for (const product of PRODUCTS_POWER) {
      expect(product.slug).toMatch(/^[a-z0-9-]+$/);
      expect(product.seoTitle.length).toBeLessThanOrEqual(60);
      expect(product.description.length).toBeGreaterThan(70);
      expect(product.description.length).toBeLessThanOrEqual(160);
      expect(product.intro.length).toBeGreaterThan(0);
      expect(product.sections.length).toBeGreaterThan(0);
    }
  });
});

describe("site data", () => {
  it("uses trailing-slash internal links", () => {
    for (const link of NAV_LINKS) expect(link.href).toMatch(/^\/.*\/$/);
  });

  it("keeps contact details in dialable form", () => {
    expect(SITE.phone.href).toMatch(/^tel:\+91\d{10}$/);
    expect(SITE.director.phone.href).toMatch(/^tel:\+91\d{10}$/);
    expect(SITE.whatsapp).toMatch(/^https:\/\/wa\.me\/91\d{10}/);
  });

  it("gives every role the fields the careers page renders", () => {
    for (const role of ROLES) {
      expect(role.responsibilities.length).toBeGreaterThan(0);
      expect(role.requirements.length).toBeGreaterThan(0);
    }
  });
});

describe("whatsapp enquiry message", () => {
  it("includes only the lines the visitor filled in", () => {
    expect(
      buildMessage({
        product: "Transformer tanks and fittings",
        quantity: "",
        drawings: "",
        name: "",
        company: "",
      }),
    ).toBe("Enquiry: Transformer tanks and fittings");
    expect(
      buildMessage({
        product: "Railway bridge girders",
        quantity: "4 spans",
        drawings: "Ready to share",
        name: "A. Rao",
        company: "Acme Rail",
      }),
    ).toBe(
      "Enquiry: Railway bridge girders\nQuantity: 4 spans\nDrawings: Ready to share\nFrom: A. Rao, Acme Rail",
    );
  });
});

describe("deployment", () => {
  it("ships every approval document that the quality page links to", async () => {
    for (const document of APPROVAL_DOCUMENTS) {
      const file = await readFile(new URL(`../../public${document.href}`, import.meta.url));
      expect(file.subarray(0, 4).toString()).toBe("%PDF");
    }
  });

  it("redirects every old .php URL on both Vercel and Cloudflare", async () => {
    const vercel = JSON.parse(
      await readFile(new URL("../../vercel.json", import.meta.url), "utf8"),
    ) as {
      redirects: { source: string; destination: string; permanent: boolean }[];
    };
    const cloudflare = await readFile(new URL("../../public/_redirects", import.meta.url), "utf8");
    const legacy = [
      "/index.php",
      "/History.php",
      "/Awards.php",
      "/Certificates.php",
      "/Capabilities.php",
      "/Products.php",
      "/Gallery.php",
      "/careers.php",
    ];
    for (const source of legacy) {
      const rule = vercel.redirects.find((redirect) => redirect.source === source);
      expect(rule?.permanent).toBe(true);
      expect(cloudflare).toContain(`${source} ${rule?.destination} 301`);
    }
  });
});
