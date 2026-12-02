export const SITE = {
  name: "United Engineering Industries",
  legalName: "United Engineering Industries Pvt. Ltd.",
  shortName: "UEI",
  url: "https://ueiindia.com",
  founded: 1973,
  title: "United Engineering Industries | Heavy Fabrication, Bhopal",
  description:
    "Heavy steel fabrication and machining in Bhopal since 1973. Railway bridge girders, heat exchangers, motor and hydro components. RDSO and IBR approved.",
  email: "united@ueiindia.com",
  careersEmail: "careers@ueiindia.com",
  phone: { display: "+91 95891 14089", href: "tel:+919589114089" },
  director: {
    name: "Neil John",
    role: "Managing Director",
    phone: { display: "+91 97555 07873", href: "tel:+919755507873" },
  },
  whatsappNumber: "919755507873",
  whatsapp:
    "https://wa.me/919755507873?text=Hello%2C%20I%20have%20an%20enquiry%20for%20United%20Engineering%20Industries.",
  address: {
    lines: [
      "50-B, 51-A, H-Sector, Industrial Area",
      "Govindpura, Bhopal",
      "Madhya Pradesh 462023, India",
    ],
    street: "50-B, 51-A, H-Sector, Industrial Area, Govindpura",
    locality: "Bhopal",
    region: "Madhya Pradesh",
    postalCode: "462023",
    country: "IN",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=United+Engineering+Industries+Govindpura+Bhopal&query_place_id=ChIJO2jahxNCfDkRvuPcMHaNz6c",
  filmUrl: "https://www.youtube.com/watch?v=ZH27n-JNBEY",
  social: {
    facebook: "https://www.facebook.com/United-Engineering-Industries-Bhopal-1421620224574008/",
    youtube: "https://www.youtube.com/watch?v=ZH27n-JNBEY",
  },
} as const;

export const NAV_LINKS = [
  { label: "Products", href: "/products/" },
  { label: "Capabilities", href: "/capabilities/" },
  { label: "Quality", href: "/quality/" },
  { label: "About", href: "/about/" },
  { label: "Careers", href: "/careers/" },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { label: "About", href: "/about/" },
  { label: "Capabilities", href: "/capabilities/" },
  { label: "Quality and approvals", href: "/quality/" },
  { label: "Awards", href: "/awards/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** The call-to-action pair used across the site. */
export const CTA = {
  primary: { label: "Request a quote", href: "/contact/" },
  secondary: { label: "View products", href: "/products/" },
} as const;
