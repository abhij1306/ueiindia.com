import type { SiteImage } from "@/data/images";

export type SpecRow = { label: string; value: string };

export type ProductSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  specs?: SpecRow[];
};

export type Product = {
  slug: string;
  name: string;
  /** One line for lists and cards. */
  summary: string;
  seoTitle: string;
  description: string;
  image?: SiteImage;
  intro: string[];
  sections: ProductSection[];
  approvals?: string[];
};
