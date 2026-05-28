import type { Product } from "@/data/catalog/types";
import { withBasePath } from "@/lib/site";

export const products: Product[] = [
  {
    id: "zeus",
    name: "Zeus",
    slug: "zeus",
    image: withBasePath("/images/zeus-cocina.png"),
    format: "60x120",
    finishes: ["Mate", "Rectificado"],
    uses: ["Pisos", "Paredes", "Cocinas", "Comercios"],
    environments: ["Cocina", "Sala", "Comercio", "Fachada"],
    style: "Moderno",
    collection: "Grandes formatos",
    description:
      "Superficie clara de lectura mineral para espacios amplios, contemporáneos y orientados a alto valor percibido.",
    tone: "Piedra clara con presencia arquitectónica",
    featured: true,
    largeFormat: true,
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Interiores residenciales, áreas comerciales y paredes de alto impacto.",
      maintenance: "Limpieza habitual con agua y productos neutros.",
      origin: "Fabricación nacional.",
      notes: "Ficha referencial. Consultar disponibilidad y lote antes de cerrar la compra."
    }
  },
  {
    id: "nogal",
    name: "Nogal",
    slug: "nogal",
    image: withBasePath("/images/nogal-sala.png"),
    format: "20x60",
    finishes: ["Mate", "Rústico"],
    uses: ["Pisos", "Paredes", "Exteriores"],
    environments: ["Sala", "Exterior", "Fachada"],
    style: "Cálido",
    collection: "Maderas",
    description:
      "Interpretación cálida de madera cerámica para proyectos que buscan cercanía visual sin sacrificar durabilidad.",
    tone: "Madera contemporánea de tono medio",
    featured: true,
    boxCoverageM2: 1.2,
    technicalSheet: {
      application: "Salas, terrazas techadas, fachadas y zonas sociales.",
      maintenance: "Bajo mantenimiento y limpieza sencilla.",
      origin: "Fabricación nacional.",
      notes: "Ideal para proyectos que desean una lectura orgánica y comercial."
    }
  },
  {
    id: "hydra",
    name: "Hydra",
    slug: "hydra",
    image: withBasePath("/images/hydra-sala.png"),
    format: "60x60",
    finishes: ["Brillante", "Liso"],
    uses: ["Pisos", "Paredes", "Baños", "Comercios"],
    environments: ["Baño", "Sala", "Comercio"],
    style: "Lujo",
    collection: "Mármoles",
    description:
      "Veta intensa y profundidad cromática para baños, salas y puntos focales que necesitan sofisticación.",
    tone: "Mármol oscuro y elegante",
    featured: true,
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Baños principales, recepciones, comercios y muros de acento.",
      maintenance: "Mantener brillo con limpieza no abrasiva.",
      origin: "Fabricación nacional.",
      notes: "La lectura visual puede variar según lote y esquema de instalación."
    }
  },
  {
    id: "caura-beige",
    name: "Caura Beige",
    slug: "caura-beige",
    image: withBasePath("/images/zeus-cocina.png"),
    format: "60x60",
    finishes: ["Liso", "Mate"],
    uses: ["Pisos", "Paredes", "Baños", "Cocinas"],
    environments: ["Baño", "Cocina", "Sala"],
    style: "Minimalista",
    collection: "Piedras neutras",
    description:
      "Neutro versátil para proyectos residenciales y comerciales que necesitan amplitud visual y fácil combinación.",
    tone: "Beige mineral suave",
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Áreas interiores con tráfico residencial y comercial liviano.",
      maintenance: "Limpieza frecuente con jabón neutro.",
      origin: "Fabricación nacional.",
      notes: "Se integra muy bien con carpinterías en negro, nogal o blanco."
    }
  },
  {
    id: "caura-taupe",
    name: "Caura Taupe",
    slug: "caura-taupe",
    image: withBasePath("/images/aragon-griggio.jpg"),
    format: "60x60",
    finishes: ["Liso", "Mate"],
    uses: ["Pisos", "Paredes", "Cocinas", "Comercios"],
    environments: ["Cocina", "Sala", "Comercio"],
    style: "Clásico",
    collection: "Piedras neutras",
    description:
      "Taupe sobrio con equilibrio entre calidez y precisión, ideal para proyectos comerciales y residenciales.",
    tone: "Gris cálido refinado",
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Áreas interiores de lenguaje sobrio y larga vigencia.",
      maintenance: "Baja complejidad de mantenimiento.",
      origin: "Fabricación nacional.",
      notes: "Aporta continuidad visual en plantas abiertas."
    }
  },
  {
    id: "caura-gris",
    name: "Caura Gris",
    slug: "caura-gris",
    image: withBasePath("/images/aragon-griggio.jpg"),
    format: "60x60",
    finishes: ["Liso", "Mate"],
    uses: ["Pisos", "Paredes", "Baños", "Comercios"],
    environments: ["Baño", "Sala", "Comercio"],
    style: "Moderno",
    collection: "Piedras neutras",
    description:
      "Base gris de aspecto arquitectónico para ambientes que priorizan durabilidad, orden y neutralidad premium.",
    tone: "Gris piedra contemporáneo",
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Proyectos con lenguaje contemporáneo y alto uso diario.",
      maintenance: "Fácil limpieza para tráfico recurrente.",
      origin: "Fabricación nacional.",
      notes: "Puede funcionar como base para interiores corporativos o comerciales."
    }
  },
  {
    id: "honey",
    name: "Honey",
    slug: "honey",
    image: withBasePath("/images/nogal-sala.png"),
    format: "20x60",
    finishes: ["Estructurado", "Mate", "Rectificado"],
    uses: ["Paredes", "Baños", "Cocinas"],
    environments: ["Baño", "Cocina"],
    style: "Cálido",
    collection: "Texturas de pared",
    description:
      "Formato de pared con textura sutil y lenguaje cálido para baños, cocinas y acentos decorativos.",
    tone: "Tono miel con relieve delicado",
    boxCoverageM2: 1.2,
    technicalSheet: {
      application: "Paredes residenciales y muros de baño o cocina.",
      maintenance: "Limpieza suave para preservar textura.",
      origin: "Fabricación nacional.",
      notes: "Muy útil para combinar con pisos neutros y carpintería en madera."
    }
  },
  {
    id: "milan",
    name: "Milan",
    slug: "milan",
    image: withBasePath("/images/hero-cipres.jpg"),
    format: "30x60",
    finishes: ["Mate", "Rectificado"],
    uses: ["Paredes", "Baños", "Cocinas", "Comercios"],
    environments: ["Baño", "Cocina", "Comercio"],
    style: "Moderno",
    collection: "Paredes contemporáneas",
    description:
      "Formato moderno para muros con instalación limpia y excelente rendimiento visual en proyectos actuales.",
    tone: "Neutral elegante para pared",
    boxCoverageM2: 1.26,
    technicalSheet: {
      application: "Paredes interiores en baños, cocinas y espacios comerciales.",
      maintenance: "Superficie de mantenimiento sencillo.",
      origin: "Fabricación nacional.",
      notes: "Formato asociado a la evolución tecnológica de la marca."
    }
  },
  {
    id: "bari",
    name: "Bari",
    slug: "bari",
    image: withBasePath("/images/hero-cipres.jpg"),
    format: "30x60",
    finishes: ["Brillante", "Liso"],
    uses: ["Paredes", "Baños", "Cocinas"],
    environments: ["Baño", "Cocina"],
    style: "Clásico",
    collection: "Paredes contemporáneas",
    description:
      "Línea limpia y luminosa para baños y cocinas que piden claridad, higiene visual y sensación de amplitud.",
    tone: "Superficie brillante y comercial",
    boxCoverageM2: 1.26,
    technicalSheet: {
      application: "Revestimiento de paredes en ambientes húmedos y de mantenimiento frecuente.",
      maintenance: "Fácil limpieza para uso diario.",
      origin: "Fabricación nacional.",
      notes: "Ideal para ventas orientadas a remodelación."
    }
  },
  {
    id: "ontario-ceniza",
    name: "Ontario Ceniza",
    slug: "ontario-ceniza",
    image: withBasePath("/images/aragon-griggio.jpg"),
    format: "60x120",
    finishes: ["Mate", "Rectificado"],
    uses: ["Pisos", "Paredes", "Exteriores", "Comercios"],
    environments: ["Exterior", "Fachada", "Comercio", "Sala"],
    style: "Minimalista",
    collection: "Grandes formatos",
    description:
      "Pieza XL en tono ceniza para espacios de lenguaje corporativo, fachadas sobrias y proyectos de gran escala.",
    tone: "Ceniza mineral de alto impacto",
    largeFormat: true,
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Pisos, paredes, fachadas y comercios de gran escala visual.",
      maintenance: "Apto para esquemas de mantenimiento eficientes.",
      origin: "Fabricación nacional.",
      notes: "Gran formato con vocación premium y comercial."
    }
  },
  {
    id: "ilusion-graphite",
    name: "Ilusión Graphite",
    slug: "ilusion-graphite",
    image: withBasePath("/images/hydra-sala.png"),
    format: "60x120",
    finishes: ["Mate", "Rectificado"],
    uses: ["Pisos", "Paredes", "Baños", "Comercios"],
    environments: ["Baño", "Comercio", "Fachada"],
    style: "Lujo",
    collection: "Grandes formatos",
    description:
      "Graphite profundo para proyectos de lujo contemporáneo, retail premium y ambientes con fuerte identidad.",
    tone: "Oscuro sofisticado",
    largeFormat: true,
    boxCoverageM2: 1.44,
    technicalSheet: {
      application: "Áreas de diseño premium y muros de protagonismo visual.",
      maintenance: "Superficie durable de mantenimiento controlado.",
      origin: "Fabricación nacional.",
      notes: "Recomendado para propuestas de alto contraste."
    }
  }
];

export const productFormats = ["20x60", "30x60", "60x60", "60x120"] as const;
export const productFinishes = [
  "Brillante",
  "Estructurado",
  "Liso",
  "Mate",
  "Rectificado",
  "Rústico"
] as const;
export const productUses = [
  "Pisos",
  "Paredes",
  "Baños",
  "Cocinas",
  "Exteriores",
  "Comercios"
] as const;

export const productStyles = Array.from(new Set(products.map((product) => product.style))).sort();
