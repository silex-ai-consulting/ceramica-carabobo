export type PresentationRoute = {
  label: string;
  path: string;
};

export type PresentationDesign = {
  id: string;
  name: string;
  version: string;
  concept: string;
  description: string;
  status: string;
  baseUrl: string;
  routes: PresentationRoute[];
  badge: string;
  notes: string[];
  isExternal: boolean;
};

export const presentationDesigns: PresentationDesign[] = [
  {
    id: "original-concept",
    name: "Diseño Original",
    version: "Original",
    concept: "Primera propuesta integrada para comparar el punto de partida visual.",
    description:
      "Versión preservada con recorrido completo para revisar la estructura inicial, el tono editorial y la evolución posterior del proyecto.",
    status: "Versión preservada",
    baseUrl: "/designs/original",
    routes: [
      { label: "Inicio", path: "/designs/original" },
      { label: "Productos", path: "/designs/original/productos" },
      { label: "Nosotros", path: "/designs/original/nosotros" },
      { label: "Encuéntranos", path: "/designs/original/encuentranos" },
      { label: "Contacto", path: "/designs/original/contacto" }
    ],
    badge: "Preservado",
    notes: [
      "Punto de partida visual del proyecto.",
      "Útil para comparar estructura, lenguaje y atmósfera."
    ],
    isExternal: false
  },
  {
    id: "v1-corporate-premium",
    name: "Diseño V1 - Corporate Premium Concept",
    version: "V1",
    concept: "Concepto corporativo premium con estética clara y comercial.",
    description:
      "Versión integrada con catálogo, distribuidores, contacto y narrativa más institucional para revisar una dirección visual más cálida.",
    status: "Versión integrada",
    baseUrl: "/designs/v1",
    routes: [
      { label: "Inicio", path: "/designs/v1" },
      { label: "Productos", path: "/designs/v1/productos" },
      { label: "Nosotros", path: "/designs/v1/nosotros" },
      { label: "Encuéntranos", path: "/designs/v1/encuentranos" },
      { label: "Contacto", path: "/designs/v1/contacto" }
    ],
    badge: "Claro",
    notes: [
      "Estética comercial premium.",
      "Base visual para la calidez cromática de V3."
    ],
    isExternal: false
  },
  {
    id: "v2-vanguard",
    name: "Diseño V2 - Vanguard Concept",
    version: "V2",
    concept: "Propuesta vanguardista, oscura y cinematográfica.",
    description:
      "La versión actual con una dirección visual más escenográfica, inmersiva y expresiva para contrastar estilo, narrativa y presencia.",
    status: "Versión actual",
    baseUrl: "/",
    routes: [
      { label: "Inicio", path: "/" },
      { label: "Productos", path: "/productos" },
      { label: "Nosotros", path: "/nosotros" },
      { label: "Encuéntranos", path: "/encuentranos" },
      { label: "Contacto", path: "/contacto" }
    ],
    badge: "Vanguardista",
    notes: [
      "Dirección visual más cinematográfica.",
      "Ideal para contrastar con el enfoque claro y comercial de V3."
    ],
    isExternal: false
  },
  {
    id: "v3-anniversary-commercial",
    name: "Diseño V3 - Anniversary Commercial Concept",
    version: "V3",
    concept: "Propuesta clara, cálida y comercial basada en 70 aniversario, catálogo por series y estructura alineada al alcance cotizado.",
    description:
      "La propuesta conmemorativa y comercial enfocada en 70 aniversario, Serie Venezuela, fichas de producto, distribuidores y contacto con lenguaje premium.",
    status: "Versión destacada",
    baseUrl: "/designs/v3",
    routes: [
      { label: "Inicio", path: "/designs/v3" },
      { label: "Productos", path: "/designs/v3/productos" },
      { label: "Nosotros", path: "/designs/v3/nosotros" },
      { label: "Encuéntranos", path: "/designs/v3/encuentranos" },
      { label: "Contacto", path: "/designs/v3/contacto" }
    ],
    badge: "Más alineado al alcance",
    notes: [
      "70 aniversario.",
      "Serie Venezuela.",
      "Catálogo por series, categorías y formatos.",
      "Fichas de producto.",
      "Timeline.",
      "Contacto comercial.",
      "Creadores y comunidad."
    ],
    isExternal: false
  },
  {
    id: "real-reference",
    name: "Web real de referencia",
    version: "Referencia",
    concept: "Sitio oficial actual para contrastar contenido, estructura e identidad.",
    description:
      "Referencia externa para revisar el punto de partida institucional y comparar cada propuesta con la experiencia actual de la marca.",
    status: "Referencia oficial",
    baseUrl: "https://ceramica-carabobo.com",
    routes: [
      { label: "Inicio", path: "/" },
      { label: "Productos", path: "/productos/" },
      { label: "Nosotros", path: "/nosotros/" },
      { label: "Encuéntranos", path: "/encuentranos/" },
      { label: "Contacto", path: "/contacto/" }
    ],
    badge: "Externo",
    notes: [
      "Se abre en una pestaña aparte para comparación directa.",
      "Sirve como referencia institucional actual."
    ],
    isExternal: true
  }
];
