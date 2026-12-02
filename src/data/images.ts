import type { ImageMetadata } from "astro";
import productRailwayBridgeGirders from "@/assets/images/products/railway-bridge-girders.jpg";
import productHeatExchangersPressureVessels from "@/assets/images/products/heat-exchangers-pressure-vessels.jpg";
import productRailwayLocoWagonComponents from "@/assets/images/products/railway-loco-wagon-components.jpg";
import productHydroPowerComponents from "@/assets/images/products/hydro-power-components.jpg";
import productHtLtMotorComponents from "@/assets/images/products/ht-lt-motor-components.jpg";
import productPhaseSegregatedTerminalBoxes from "@/assets/images/products/phase-segregated-terminal-boxes.jpg";
import productTransformerTanks from "@/assets/images/products/transformer-tanks.jpg";
import productEpoxyInsulationRubberComponents from "@/assets/images/products/epoxy-insulation-rubber-components.jpg";
import cncCutting from "@/assets/images/film/cnc-cutting.jpg";
import craneBay from "@/assets/images/film/crane-bay.jpg";
import drillOperator from "@/assets/images/film/drill-operator.jpg";
import drum from "@/assets/images/film/drum.jpg";
import duct from "@/assets/images/film/duct.jpg";
import fabFloor from "@/assets/images/film/fab-floor.jpg";
import goldenFloor from "@/assets/images/film/golden-floor.jpg";
import hangingPart from "@/assets/images/film/hanging-part.jpg";
import machineHall from "@/assets/images/film/machine-hall.jpg";
import motorFrames from "@/assets/images/film/motor-frames.jpg";
import operator from "@/assets/images/film/operator.jpg";
import shopAisle from "@/assets/images/film/shop-aisle.jpg";
import shopWide from "@/assets/images/film/shop-wide.jpg";
import sparks from "@/assets/images/film/sparks.jpg";
import vtl from "@/assets/images/film/vtl.jpg";
import weldFrame from "@/assets/images/film/weld-frame.jpg";
import welder from "@/assets/images/film/welder.jpg";
import deckGirder from "@/assets/images/gallery/deck-girder.jpg";
import exhibition from "@/assets/images/gallery/exhibition.jpg";
import hydroTest from "@/assets/images/gallery/hydro-test.jpg";
import pressureVessel from "@/assets/images/gallery/pressure-vessel.jpg";
import transformerTank from "@/assets/images/gallery/transformer-tank.jpg";
import trussBridge from "@/assets/images/gallery/truss-bridge.jpg";
import verticalLathe from "@/assets/images/gallery/vertical-lathe.jpg";

export type SiteImage = { src: ImageMetadata; alt: string };

/** Stills from the company film (1280 x 720). */
export const FILM = {
  cncCutting: { src: cncCutting, alt: "CNC flame cutting of steel plate" },
  craneBay: { src: craneBay, alt: "Overhead cranes spanning the main fabrication bay" },
  drillOperator: { src: drillOperator, alt: "Operator setting up a radial drilling machine" },
  drum: { src: drum, alt: "Large fabricated steel shell on the shop floor" },
  duct: { src: duct, alt: "Curved heavy steel fabrication being assembled" },
  fabFloor: { src: fabFloor, alt: "Welders working on a heavy steel fabrication" },
  goldenFloor: { src: goldenFloor, alt: "Machine shop floor with radial drilling machines" },
  hangingPart: { src: hangingPart, alt: "Fabricated assembly lifted by overhead crane" },
  machineHall: { src: machineHall, alt: "Row of vertical turret lathes in the machine shop" },
  motorFrames: { src: motorFrames, alt: "Finished motor frames stacked for dispatch" },
  operator: { src: operator, alt: "Machinist adjusting a boring machine" },
  shopAisle: { src: shopAisle, alt: "Central aisle of the machine shop" },
  shopWide: { src: shopWide, alt: "Fabricated frames laid out across the assembly bay" },
  sparks: { src: sparks, alt: "Sparks from grinding a steel weld" },
  vtl: { src: vtl, alt: "Vertical turret lathe machining a large component" },
  weldFrame: { src: weldFrame, alt: "Welding a fabricated steel frame" },
  welder: { src: welder, alt: "Welder working on a machined steel ring" },
} satisfies Record<string, SiteImage>;

/** Photographs carried over from the previous site. They are small, so show them small. */
export const PHOTOS = {
  deckGirder: { src: deckGirder, alt: "Steel deck girder span with walkway and railings" },
  exhibition: {
    src: exhibition,
    alt: "UEI motor and terminal box display at an industry exhibition",
  },
  hydroTest: { src: hydroTest, alt: "Hydro test of a heat exchanger tube bundle" },
  pressureVessel: { src: pressureVessel, alt: "Horizontal pressure vessel on saddles" },
  transformerTank: { src: transformerTank, alt: "Fabricated transformer tanks ready for dispatch" },
  trussBridge: { src: trussBridge, alt: "Steel truss railway bridge" },
  verticalLathe: { src: verticalLathe, alt: "Vertical turret lathe in the UEI machine shop" },
} satisfies Record<string, SiteImage>;

/** Illustrative product pictures supplied by the owner, keyed by product slug. Used on cards. */
export const PRODUCT_PICTURES: Record<string, SiteImage> = {
  "railway-bridge-girders": {
    src: productRailwayBridgeGirders,
    alt: "Long steel plate girders laid out on a fabrication shop floor",
  },
  "heat-exchangers-pressure-vessels": {
    src: productHeatExchangersPressureVessels,
    alt: "Pressure vessels and a tube bundle under assembly in a workshop",
  },
  "railway-loco-wagon-components": {
    src: productRailwayLocoWagonComponents,
    alt: "Bogie frames and wheelsets on a fabrication shop floor",
  },
  "hydro-power-components": {
    src: productHydroPowerComponents,
    alt: "Turbine runner and spiral casing sections in a heavy fabrication bay",
  },
  "ht-lt-motor-components": {
    src: productHtLtMotorComponents,
    alt: "Motor stator frames, rotors and end shields in a workshop",
  },
  "phase-segregated-terminal-boxes": {
    src: productPhaseSegregatedTerminalBoxes,
    alt: "Steel terminal boxes being assembled on a workbench",
  },
  "transformer-tanks": {
    src: productTransformerTanks,
    alt: "Fabricated transformer tanks with fittings on a shop floor",
  },
  "epoxy-insulation-rubber-components": {
    src: productEpoxyInsulationRubberComponents,
    alt: "Epoxy insulators, rubber gaskets and moulded parts on a workbench",
  },
};
