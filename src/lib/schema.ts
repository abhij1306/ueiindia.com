import type { Graph, Thing } from "schema-dts";
import { SITE } from "@/data/site";
import type { Product } from "@/data/types";

export type JsonLd = Graph;

export type Crumb = { name: string; path: string };

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

const organizationNode = (): Thing => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  alternateName: SITE.shortName,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/favicon.png`,
  image: `${SITE.url}/og.jpg`,
  email: SITE.email,
  telephone: SITE.phone.display,
  foundingDate: String(SITE.founded),
  sameAs: [SITE.social.facebook, SITE.social.youtube],
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: SITE.phone.display,
    email: SITE.email,
    areaServed: "Worldwide",
    availableLanguage: ["en", "hi"],
  },
});

const websiteNode = (): Thing => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  description: SITE.description,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
});

const breadcrumbNode = (url: string, crumbs: Crumb[]): Thing => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumbs`,
  itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: `${SITE.url}${crumb.path}`,
  })),
});

const graph = (nodes: Thing[]): Graph =>
  ({ "@context": "https://schema.org", "@graph": nodes }) as Graph;

export function buildHomeSchema(): Graph {
  return graph([
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/#webpage`,
      url: `${SITE.url}/`,
      name: SITE.title,
      description: SITE.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      inLanguage: "en-IN",
    },
  ]);
}

export function buildPageSchema(page: {
  path: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}): Graph {
  const url = `${SITE.url}${page.path}`;
  return graph([
    organizationNode(),
    websiteNode(),
    {
      "@type": page.type ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${url}#breadcrumbs` },
      inLanguage: "en-IN",
    },
    breadcrumbNode(url, page.crumbs),
  ]);
}

export function buildProductSchema(product: Product): Graph {
  const path = `/products/${product.slug}/`;
  const url = `${SITE.url}${path}`;
  const base = buildPageSchema({
    path,
    title: product.seoTitle,
    description: product.description,
    crumbs: [
      { name: "Products", path: "/products/" },
      { name: product.name, path },
    ],
  });
  const nodes = [...(base["@graph"] as Thing[])];
  nodes.push({
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    description: product.description,
    url,
    image: `${SITE.url}/og.jpg`,
    category: "Heavy engineering and fabrication",
    brand: { "@type": "Brand", name: SITE.name },
    manufacturer: { "@id": ORG_ID },
  });
  return graph(nodes);
}
