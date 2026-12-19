import type { StaticImageData } from "next/image";
import type { DoorVariant } from "@/components/door-art";
import grafito from "@/public/images/puertas/puerta-grafito.webp";
import curva from "@/public/images/puertas/puerta-curva.webp";
import grisVeteada from "@/public/images/puertas/puerta-gris-veteada.webp";
import madera from "@/public/images/puertas/puerta-madera.webp";
import lineas from "@/public/images/puertas/puerta-lineas.webp";
import dobleMadera from "@/public/images/puertas/puerta-doble-madera.webp";
import dobleLineas from "@/public/images/puertas/puerta-doble-lineas.webp";
import cafeRanuras from "@/public/images/puertas/puerta-cafe-ranuras.webp";
import negraMarmol from "@/public/images/puertas/puerta-negra-marmol.webp";
import dobleCafe from "@/public/images/puertas/puerta-doble-cafe.webp";

export type DoorCategory = "exterior" | "doble";

export type Door = {
  id: string;
  /** Código de modelo del fabricante, p. ej. S-068. */
  code?: string;
  /** Puntos de seguridad de la cerradura. */
  security?: string;
  name: string;
  category: DoorCategory;
  /** Dibujo de respaldo cuando no hay foto. */
  art: DoorVariant;
  /** Foto recortada de la puerta (sin fondo). */
  image?: StaticImageData;
  summary: string;
  material: string;
  finishes: string[];
  /** Medida fija de importación; usar marcador mientras no haya datos reales. */
  size: string;
  thickness: string;
  hardware: string;
  insulation: string;
  fireRating?: string;
  price: string;
};

export const CATEGORY_LABEL: Record<DoorCategory, string> = {
  exterior: "Residenciales / Seguridad",
  doble: "Puerta y media",
};

const PRICE = "Precio por cotizar";
const TBD = "[Por confirmar]";

export const DOORS: Door[] = [
  {
    id: "ext-grafito",
    code: "S-068",
    name: "Grafito con tirador vertical",
    category: "exterior",
    art: "steel",
    image: grafito,
    summary: "S-068 · 2.05 × 1.00 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Gris grafito mate"],
    size: "2.05 × 1.00 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Tirador vertical de acero inoxidable, cerradura de cilindro y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "ext-bicolor-curva",
    code: "G-642",
    name: "Bicolor con tirador curvo",
    category: "exterior",
    art: "steel",
    image: curva,
    summary: "G-642 · 2.05 × 1.00 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Gris oscuro y gris claro"],
    size: "2.05 × 1.00 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Tirador curvo de acero inoxidable, cerradura de cilindro y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "ext-gris-veteada",
    code: "M-005",
    name: "Gris veteado con tirador largo",
    category: "exterior",
    art: "steel",
    image: grisVeteada,
    summary: "M-005 · 2.05 × 1.00 m · 12 puntos de seguridad · 100% acerado.",
    material: "100% acerado",
    finishes: ["Veteado gris"],
    size: "2.05 × 1.00 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Tirador vertical largo de acero inoxidable, cerradura de cilindro y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "ext-madera-franja",
    code: "N-316",
    name: "Tipo madera con franja negra",
    category: "exterior",
    art: "steel",
    image: madera,
    summary: "N-316 · 2.05 × 0.96 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Acabado tipo madera","Franja negra"],
    size: "2.05 × 0.96 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija con cerradura integrada y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "ext-negra-barras",
    code: "N-708",
    name: "Negra con barras metálicas",
    category: "exterior",
    art: "steel",
    image: lineas,
    summary: "N-708 · 2.05 × 0.96 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Negro mate","Barras metálicas"],
    size: "2.05 × 0.96 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija con cerradura y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "ext-cafe-ranuras",
    code: "S-067",
    name: "Café con ranuras horizontales",
    category: "exterior",
    art: "steel",
    image: cafeRanuras,
    summary: "S-067 · 2.05 × 0.96 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Café mate"],
    size: "2.05 × 0.96 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija de acero inoxidable con cerradura y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "ext-negra-marmol",
    name: "Negra efecto mármol",
    category: "exterior",
    art: "steel",
    image: negraMarmol,
    summary: "2.05 × 0.96 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Negro efecto mármol"],
    size: "2.05 × 0.96 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija negra con cerradura y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "doble-madera-franja",
    code: "N-316",
    name: "Puerta y media tipo madera",
    category: "doble",
    art: "steel",
    image: dobleMadera,
    summary: "N-316 · 2.05 × 1.20 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Acabado tipo madera","Franja negra"],
    size: "2.05 × 1.20 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija con cerradura integrada y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "doble-negra-barras",
    code: "N-708",
    name: "Puerta y media negra con barras",
    category: "doble",
    art: "steel",
    image: dobleLineas,
    summary: "N-708 · 2.05 × 1.20 m · 12 puntos de seguridad · 100% acerado.",
    material: "100% acerado",
    finishes: ["Negro mate","Barras metálicas"],
    size: "2.05 × 1.20 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija con cerradura integrada y mirilla",
    insulation: TBD,
    price: PRICE,
  },
  {
    id: "doble-cafe-paneles",
    code: "S-067",
    name: "Puerta y media café con paneles",
    category: "doble",
    art: "steel",
    image: dobleCafe,
    summary: "S-067 · 2.05 × 1.20 m · 12 puntos de seguridad · 100% metal acerado.",
    material: "100% metal acerado",
    finishes: ["Café"],
    size: "2.05 × 1.20 m",
    security: "12 puntos de seguridad",
    thickness: TBD,
    hardware: "Manija de acero inoxidable con cerradura y mirilla",
    insulation: TBD,
    price: PRICE,
  },
];

export const TBD_LABEL = TBD;
