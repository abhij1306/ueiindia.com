import type { SpecRow } from "@/data/types";

export const PLANT_FACTS: SpecRow[] = [
  { label: "Total plant area", value: "96,000 sq ft" },
  { label: "Covered area", value: "90,000 sq ft" },
  { label: "Maximum single lift", value: "80 MT" },
  { label: "Largest bay", value: "48 m long, 18 m wide, 18 m under hook" },
];

export const FABRICATION: SpecRow[] = [
  { label: "CNC cutting", value: "Oxy-fuel and plasma" },
  { label: "Shearing", value: "Shearing machine" },
  { label: "Hydraulic press", value: "300 MT capacity" },
  { label: "Shot blast chamber", value: "6 m x 6 m x 6 m" },
  { label: "Stress relieving chamber", value: "4 m x 4 m x 4 m" },
  { label: "Paint booth", value: "6 m x 6 m x 6 m" },
];

export const WELDING = [
  { code: "SMAW", name: "Shielded metal arc welding (manual)" },
  { code: "GMAW", name: "Gas metal arc welding" },
  { code: "SAW", name: "Submerged arc welding" },
  { code: "GTAW", name: "Gas tungsten arc welding" },
  { code: "FCAW", name: "Flux-cored arc welding" },
] as const;

export const WELDER_QUALIFICATION = "Welders are qualified to ASME, IBR, ISO and IS standards.";

export const MACHINING: SpecRow[] = [
  { label: "Vertical turret lathes", value: "4, up to 3.3 m diameter and 3.3 m height" },
  { label: "Horizontal boring machines", value: "3" },
  { label: "Radial drilling machines", value: "7" },
  { label: "Lathes", value: "5" },
  { label: "Milling machine", value: "1" },
];

export const TESTING = [
  "Dye penetrant inspection (DPI)",
  "Magnetic particle inspection (MPI)",
  "Ultrasonic testing (UT)",
  "Hydro test facility",
  "High voltage test up to 30 kV",
] as const;

export const ENGINEERING_SCOPE = [
  "Heavy fabrication and heavy machining",
  "Heat exchangers",
  "Steel bridge girders, expansion joints and bearings for railways and bridges",
  "Components for railway wagons and locomotives",
  "Components and fabricated assemblies for HT and LT motors",
  "Phase segregated terminal boxes",
  "Transformer tanks, roller bracket and bushing head assemblies",
] as const;
