import { FILM } from "@/data/images";
import type { Product } from "@/data/types";

/** Products for motors, switchgear and transformers. */
export const PRODUCTS_POWER: Product[] = [
  {
    slug: "ht-lt-motor-components",
    name: "HT and LT motor components",
    summary: "Motor bodies, end shields, fan covers, coolers and complete kits for motor OEMs.",
    seoTitle: "HT/LT Motor Components & Fabricated Motor Bodies",
    description:
      "Fabricated motor bodies, end shields, fan covers, heat exchangers and complete matched kits for HT and LT motor manufacturers, supplied from Bhopal.",
    image: FILM.motorFrames,
    intro: [
      "Beyond heavy fabrication and machining, United supplies heat exchangers and industrial coolers, end shields, fan covers, fans and other accessories for HT and LT motors. We are a key supplier of motor components to OEMs.",
      "Our motor bodies are used in energy efficient motors, air cooled and water cooled motors, tube ventilated motors, flameproof motors for hazardous areas and barrel type motors.",
    ],
    sections: [
      {
        title: "Components",
        items: [
          "Fabricated motor bodies and stator frames",
          "End shields",
          "Fan covers and fans",
          "Heat exchangers and industrial coolers",
          "Insulation and rubber components",
        ],
      },
      {
        title: "Kit supply scheme",
        paragraphs: [
          "United designed a supply scheme in which the frame, heat exchanger, end shields and accessories are match marked at our works and delivered as one kit. Major motor manufacturers have adopted it.",
        ],
        items: [
          "Avoids assembly shop issues such as hole mismatch and improper fitting",
          "One inspection point for the whole kit",
          "Lower inventory",
          "Fewer follow-ups and purchase orders per project",
          "Shorter project execution time and faster delivery",
        ],
      },
    ],
  },
  {
    slug: "phase-segregated-terminal-boxes",
    name: "Phase segregated terminal boxes",
    summary:
      "PSTBs designed in house for 3.3, 6.6 and 11 kV motors, with fault capacity up to 500 MVA.",
    seoTitle: "Phase Segregated Terminal Box (PSTB) Manufacturer",
    description:
      "Phase segregated terminal boxes designed and built in Bhopal for 3.3 kV, 6.6 kV and 11 kV motors. Fault capacity up to 500 MVA, weatherproof for outdoor use.",
    intro: [
      "Phase segregated terminal boxes eliminate phase to phase faults. UEI designs its PSTBs in house and is a leading manufacturer in Bhopal, supplying boxes together with a complete range of spares, insulation and rubber components.",
      "If a fault develops between phase and earth inside one of the glass reinforced plastic terminal enclosures, the rapid build-up of pressure fractures the enclosure across its rear wall and releases hot gases and flame into the steel phase segregated compartment. At a low fault level the fault products stay within that compartment. At a high fault level the Bakelite relief disc fails and the fault products pass into the motor interior, where they cool and disperse.",
    ],
    sections: [
      {
        title: "Phase segregated terminal box",
        items: [
          "Fitted to non flameproof motors",
          "Installed in petrochemical and other critical plants",
          "Weatherproof for outdoor applications",
          "Suitable for 3,300, 6,600 or 11,000 volt systems",
          "Maximum stator winding cable size 120 sq mm",
          "Replaceable indicating desiccator units, one per phase",
          "Supply cable entry from any of four directions at 90 degrees",
        ],
        specs: [
          { label: "3.3 kV", value: "250 MVA fault capacity, 400 A full load current" },
          { label: "6.6 kV", value: "500 MVA fault capacity, 360 A full load current" },
          { label: "11 kV", value: "500 MVA fault capacity, 210 A full load current" },
        ],
      },
      {
        title: "Phase insulated flameproof terminal box",
        items: [
          "Weatherproof for outdoor applications, including Division 2 areas",
          "Suitable for 3,300 volt systems",
          "Phase to phase protection",
          "Replaceable indicating desiccator unit",
          "Supply cable entry from above or below",
        ],
        specs: [{ label: "3.3 kV", value: "250 MVA fault capacity, 400 A full load current" }],
      },
    ],
  },
  {
    slug: "transformer-tanks",
    name: "Transformer tanks and fittings",
    summary: "Transformer tanks, end frames, roller brackets and bushing head assemblies.",
    seoTitle: "Transformer Tanks & Fittings Manufacturer",
    description:
      "Fabricated transformer tanks, end frames, single and twin roller brackets and bushing head assemblies, made from high grade material in Bhopal.",
    image: FILM.shopWide,
    intro: [
      "We are a regular manufacturer of robust transformer fabrications. Our transformer tanks are fabricated from high grade raw material and serve a wide range of applications, and we supply the tank together with its accessories.",
    ],
    sections: [
      {
        title: "Key supplies",
        items: [
          "Transformer tanks and fittings",
          "End frames",
          "Roller brackets, single and twin",
          "Bushing head assemblies",
        ],
      },
    ],
  },
  {
    slug: "epoxy-insulation-rubber-components",
    name: "Epoxy, insulation and rubber components",
    summary:
      "More than 200 moulded rubber, nylon and epoxy parts, including insulators and gaskets.",
    seoTitle: "Epoxy, Insulation & Rubber Moulded Components",
    description:
      "More than 200 moulded rubber products in natural, neoprene, nitrile and EPDM rubber, plus nylon and epoxy insulators and gaskets used by motor OEMs.",
    intro: [
      "United makes more than 200 different moulded rubber products for varied applications, along with parts in nylon and epoxy. Our insulators and rubber gaskets are widely used in motors by OEMs.",
    ],
    sections: [
      {
        title: "Materials",
        items: [
          "Natural rubber",
          "Neoprene",
          "Nitrile",
          "EPDM (ethylene propylene diene monomer)",
          "Nylon",
          "Epoxy",
        ],
      },
      {
        title: "Typical parts",
        items: [
          "Insulators",
          "Rubber gaskets",
          "Moulded rubber components for motors and terminal boxes",
        ],
      },
    ],
  },
];
