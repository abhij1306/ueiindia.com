import type { SpecRow } from "@/data/types";

export const STATS: SpecRow[] = [
  { value: "1973", label: "Year established" },
  { value: "500+", label: "Industrial projects" },
  { value: "20", label: "Countries supplied" },
  { value: "1,000+", label: "Components delivered" },
];

export const SECTORS = [
  "Rail transportation",
  "Steel bridges and girders",
  "Nuclear power",
  "Thermal and hydro energy",
  "Steel, cement and minerals",
  "Petrochemicals",
] as const;

export const CLIENTS = [
  "ABB",
  "Alstom",
  "Andritz Hydro",
  "Areva",
  "BHEL",
  "Bharat Oman Refineries",
  "CG",
  "Converteam",
  "FLSmidth",
  "GE",
  "HEG",
  "Jeumont Electric",
  "Jyoti",
  "Megatherm",
  "Siemens",
  "TMEIC",
  "WEG",
] as const;

export const FOUNDERS = ["Late Mr. J.V. John", "Late Mr. Henry Sabastine"] as const;

export const ISO_CERTIFICATES = [
  { code: "ISO 9001:2015", scope: "Quality management", image: "iso9001" },
  { code: "ISO 14001:2015", scope: "Environmental management", image: "iso14001" },
  { code: "ISO 45001:2018", scope: "Occupational health and safety", image: "iso45001" },
  {
    code: "ISO 10002:2014",
    scope: "Customer satisfaction and complaints handling",
    image: "iso10002",
  },
] as const;

export const APPROVALS = [
  { body: "RDSO", scope: "Fabrication and supply of steel bridge girders and expansion joints." },
  { body: "IBR", scope: "Boiler pressure parts and pipeline fabrication." },
  { body: "ICF, Indian Railways", scope: "Loco and wagon items and components." },
  { body: "DLW, Indian Railways", scope: "Loco and wagon items and components." },
] as const;

export const APPROVAL_DOCUMENTS = [
  { title: "RDSO approval, Part A", href: "/certificates/rdso-approval-part-a.pdf" },
  { title: "RDSO, expansion joints", href: "/certificates/rdso-expansion-joints.pdf" },
  { title: "RDSO, POT-PTFE bearings", href: "/certificates/rdso-pot-ptfe-bearings.pdf" },
  { title: "EN 15085-2 certificate", href: "/certificates/en-15085-2.pdf" },
  { title: "Aluminium tanks approval", href: "/certificates/aluminium-tanks-approval.pdf" },
] as const;

export const AWARDS = [
  {
    title: "Quality Mark Award",
    date: "20 September 2015",
    place: "The Grand Bhagwati, Indore",
    body: "The Madhya Pradesh chapter of the Quality Mark Trust recognised United Engineering Industries for the quality of its heavy engineering products, under the Make in India theme. The trust was set up by professionals in quality, environment, health and safety management to honour organisations dedicated to making quality products.",
  },
  {
    title: "FMPCCI Outstanding Achievement Award 2014",
    date: "21 March 2015",
    place: "Courtyard by Marriott, Bhopal",
    body: "The Federation of Madhya Pradesh Chambers of Commerce and Industry recognised United Engineering Industries for corporate social responsibility. The award was presented by Chief Minister Shri Shivraj Singh Chouhan and Shri R.N. Agrawal, CMD of the Dainik Bhaskar Group.",
  },
  {
    title: "Skoch Achiever Order of Merit",
    date: "21 March 2015",
    place: "Le Meridien, Janpath, New Delhi",
    body: "Awarded at the 39th Skoch Summit. United was one of 200 organisations selected from nearly 500,000 SMEs in India, placing it in the top 10 percent of those evaluated.",
  },
  {
    title: "Best SME, FY 2011-12",
    date: "8 October 2014",
    place: "Global Investors Summit, Indore",
    body: "Awarded by the Government of Madhya Pradesh for outstanding performance in 2011-12, at a summit attended by more than 3,500 delegates. Presented by Industry Minister Yashodhara Raje Scindia, Union MSME Minister Shri Kalraj Mishra, Lok Sabha Speaker Sumitra Mahajan and Chief Minister Shri Shivraj Singh Chouhan.",
  },
] as const;
