import { FILM } from "@/data/images";
import type { Product } from "@/data/types";
import { PRODUCTS_POWER } from "@/data/products-power";

const PRODUCTS_STRUCTURAL: Product[] = [
  {
    slug: "railway-bridge-girders",
    name: "Railway bridge girders",
    summary: "RDSO approved fabrication of steel bridge girders, expansion joints and bearings.",
    seoTitle: "Railway Bridge Girders | RDSO Approved Fabricator",
    description:
      "RDSO approved fabrication of steel railway bridge girders, expansion joints and POT-PTFE bearings, built in a 48 m bay with 80 MT lifting capacity.",
    image: FILM.craneBay,
    intro: [
      "United executes steel girder fabrication projects from start to finish. A complete assembly line, qualified and experienced staff and high performance machines let us deliver within the stipulated time frame.",
      "The shop is approved by RDSO, Lucknow for fabrication and supply of steel bridge girders and expansion joints, and for POT-PTFE bearings.",
    ],
    sections: [
      {
        title: "Shop facilities",
        specs: [
          { label: "Total plant area", value: "96,000 sq ft" },
          { label: "Area under EOT cranes", value: "90,000 sq ft" },
          { label: "Maximum single lift", value: "80 MT" },
          { label: "Shop bay size", value: "48 m long, 18 m wide, 18 m under hook" },
        ],
      },
      {
        title: "Process equipment",
        items: [
          "CNC oxy-fuel and plasma cutting, pug cutting machines",
          "Submerged arc welding machines",
          "Radial drill and magnet drill machines",
          "End milling machines",
          "Shot blast plant to prepare the surface for paint adherence",
          "Metalizing: molten metal sprayed on cleaned steel as a protective coating",
          "Paint shop, painting to the customer's specification",
        ],
      },
    ],
    approvals: ["RDSO: steel bridge girders", "RDSO: expansion joints", "RDSO: POT-PTFE bearings"],
  },
  {
    slug: "heat-exchangers-pressure-vessels",
    name: "Heat exchangers, pressure vessels and storage tanks",
    summary:
      "Shell and tube heat exchangers, pressure vessels, tanks and finned tubes to TEMA, ASME, API and IS.",
    seoTitle: "Heat Exchangers & Pressure Vessels Manufacturer",
    description:
      "Shell and tube heat exchangers, pressure vessels, storage tanks and finned tubes built to TEMA, ASME, API and IS standards. IBR approved shop in Bhopal.",
    image: FILM.drum,
    intro: [
      "We manufacture heat transfer equipment for oil and gas, power generation plants and HT/LT motors: shell and tube heat exchangers, pressure vessels and storage tanks to TEMA, ASME, API and IS standards.",
      "United has completed short lead time projects for spares, re-tubing and maintenance of oil coolers, heat exchanger tube bundles and LP heaters already installed in commissioned plants.",
    ],
    sections: [
      {
        title: "Product range",
        items: [
          "Shell and tube heat exchangers",
          "Pressure vessels",
          "Storage tanks",
          "Oil coolers and industrial coolers",
          "Tube bundles, re-tubing and spares",
        ],
      },
      {
        title: "Finned tubes, made in house",
        paragraphs: [
          "Finned tubes dissipate heat faster and give a higher heat transfer coefficient in heat exchangers. Two ranges are in production.",
        ],
        specs: [
          {
            label: "Crimped fin",
            value:
              "Copper fin wound helically over the tube under high mechanical tension for maximum contact. Operating temperature up to 250 °C.",
          },
          {
            label: "Wire wound",
            value:
              "Continuous loops of bare or tinned copper wire soldered around the tube for full contact. High heat transfer with low air pressure drop. Operating temperature up to 180 °C.",
          },
        ],
      },
    ],
    approvals: [
      "IBR: boiler pressure parts and pipeline fabrication",
      "Standards: TEMA, ASME, API, IS",
    ],
  },
  {
    slug: "railway-loco-wagon-components",
    name: "Railway loco and wagon components",
    summary: "Bogie frames, bolsters and end walls from a shop approved by DLW, ICF and RDSO.",
    seoTitle: "Railway Loco & Wagon Components | DLW, ICF Approved",
    description:
      "Bogie frames, bogie bolsters, end walls and fabricated components for locomotives and wagons. Shop approved by DLW Varanasi, ICF Chennai and RDSO Lucknow.",
    image: FILM.weldFrame,
    intro: [
      "We manufacture a wide range of components for railway locomotives and wagons. Large and heavy fabrication, machining and testing are all done in house.",
      "Major items include bogie frames, bogie bolsters and railway end walls, made to international standards from quality material and widely used across the railway industry.",
    ],
    sections: [
      {
        title: "Major items",
        items: [
          "Bogie frames",
          "Bogie bolsters",
          "Railway end walls",
          "Fabricated loco and wagon assemblies",
        ],
      },
    ],
    approvals: [
      "DLW, Varanasi: loco and wagon components",
      "ICF, Chennai: loco and wagon components",
      "RDSO, Lucknow: steel bridge girders",
      "EN 15085-2: welding of railway vehicles and components",
    ],
  },
  {
    slug: "hydro-power-components",
    name: "Hydro power components",
    summary: "Precision welded fabrication and machining for hydro plants and equipment makers.",
    seoTitle: "Hydro Power Components | Heavy Fabrication",
    description:
      "Precision welded fabrication and heavy machining for hydro power plants and hydro equipment manufacturers, with projects for Andritz Hydro, Alstom and BHEL.",
    image: FILM.duct,
    intro: [
      "We manufacture a wide range of products for hydro power plants and hydro equipment manufacturers. Precision welded fabrication is a core strength, and our manufacturing and machining facilities are trusted for heavy hydro components.",
    ],
    sections: [
      {
        title: "Projects delivered for",
        items: ["Andritz Hydro, Mandideep", "Alstom India Limited, Vadodara", "BHEL, Bhopal"],
      },
    ],
  },
];

export const PRODUCTS: Product[] = [...PRODUCTS_STRUCTURAL, ...PRODUCTS_POWER];

export const getProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);
