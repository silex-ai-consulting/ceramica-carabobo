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
    id: "original-reference",
    name: "Diseño original / referencia actual",
    version: "Referencia externa",
    concept: "Web original o versión vieja usada como referencia",
    description:
      "Referencia fuera de esta rama para comparar identidad, contenido base y contraste de evolución durante la presentación.",
    status: "Disponible si el servidor en localhost:3001 está activo",
    baseUrl: "http://localhost:3001",
    routes: [
      { label: "Inicio", path: "/" },
      { label: "Productos", path: "/productos" },
      { label: "Nosotros", path: "/nosotros" },
      { label: "Encuéntranos", path: "/encuentranos" },
      { label: "Contacto", path: "/contacto" }
    ],
    badge: "Referencia",
    notes: [
      "Vive fuera de esta rama y no intenta cambiar Git desde la web.",
      "Sirve para contextualizar el salto entre la referencia y los conceptos internos."
    ],
    isExternal: true
  },
  {
    id: "v1-corporate-premium",
    name: "Diseño V1 - Corporate Premium Concept",
    version: "V1",
    concept: "Propuesta corporativa premium, comercial y funcional",
    description:
      "La versión V1 preservada dentro de esta misma app con navegación completa, catálogo, distribuidores, asistente y formularios.",
    status: "Integrado en esta app",
    baseUrl: "/designs/v1",
    routes: [
      { label: "Inicio", path: "/designs/v1" },
      { label: "Productos", path: "/designs/v1/productos" },
      { label: "Nosotros", path: "/designs/v1/nosotros" },
      { label: "Encuéntranos", path: "/designs/v1/encuentranos" },
      { label: "Contacto", path: "/designs/v1/contacto" }
    ],
    badge: "Integrado",
    notes: [
      "Conserva la estética y la experiencia comercial previa dentro de la rama actual.",
      "Permite comparar V1 y V2 sin salir del proyecto."
    ],
    isExternal: false
  },
  {
    id: "v2-vanguard",
    name: "Diseño V2 - Vanguard Concept",
    version: "V2",
    concept: "Showroom digital industrial premium y cinematográfico",
    description:
      "La nueva propuesta principal con un lenguaje visual más radical, oscuro, arquitectónico e interactivo.",
    status: "Diseño actual en desarrollo",
    baseUrl: "/",
    routes: [
      { label: "Inicio", path: "/" },
      { label: "Productos", path: "/productos" },
      { label: "Nosotros", path: "/nosotros" },
      { label: "Encuéntranos", path: "/encuentranos" },
      { label: "Contacto", path: "/contacto" }
    ],
    badge: "Activo",
    notes: [
      "Usa las rutas principales del proyecto.",
      "Pensado para presentar una evolución de marca mucho más vanguardista."
    ],
    isExternal: false
  }
];
