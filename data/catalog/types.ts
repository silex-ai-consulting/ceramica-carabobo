export type NavItem = {
  label: string;
  href: string;
};

export type ProductFinish =
  | "Brillante"
  | "Estructurado"
  | "Liso"
  | "Mate"
  | "Rectificado"
  | "Rústico";

export type ProductFormat = "20x60" | "30x60" | "60x60" | "60x120";

export type ProductUse =
  | "Pisos"
  | "Paredes"
  | "Baños"
  | "Cocinas"
  | "Exteriores"
  | "Comercios";

export type Environment =
  | "Baño"
  | "Cocina"
  | "Sala"
  | "Exterior"
  | "Fachada"
  | "Comercio";

export type StylePreference =
  | "Moderno"
  | "Cálido"
  | "Lujo"
  | "Rústico"
  | "Minimalista"
  | "Clásico";

export type Product = {
  id: string;
  name: string;
  slug: string;
  image: string;
  format: ProductFormat;
  finishes: ProductFinish[];
  uses: ProductUse[];
  environments: Environment[];
  style: StylePreference | "Industrial";
  collection: string;
  description: string;
  tone: string;
  featured?: boolean;
  largeFormat?: boolean;
  boxCoverageM2: number;
  technicalSheet: {
    application: string;
    maintenance: string;
    origin: string;
    notes: string;
  };
};

export type Distributor = {
  id: string;
  name: string;
  state: string;
  city: string;
  address: string;
  phone: string;
  locationHint: string;
  note?: string;
  source: "real-site" | "example";
};

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};

export type AssistantRule = {
  environment: Environment;
  style: StylePreference;
  intro: string;
  productSlugs: string[];
};

export type InspirationItem = {
  name: string;
  environment: Environment;
  image: string;
  description: string;
};
