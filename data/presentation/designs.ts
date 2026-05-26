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
    name: "Diseño Original - Primera propuesta cargada",
    version: "Original",
    concept: "Concepto editorial oscuro y atmosférico",
    description:
      "La primera dirección visual del proyecto, ahora preservada dentro de la misma app con navegación completa y accesible públicamente.",
    status: "Integrado en esta app",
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
      "Mantiene la estética con la que arrancó la propuesta antes de las iteraciones posteriores.",
      "Ideal para mostrar el punto de partida conceptual ya integrado en la demo pública."
    ],
    isExternal: false
  },
  {
    id: "v1-corporate-premium",
    name: "Diseño V1 - Corporate Premium Concept",
    version: "V1",
    concept: "Propuesta corporativa premium, comercial y funcional",
    description:
      "La versión V1 preservada dentro de esta misma app con catálogo, distribuidores, asistente y formularios comerciales.",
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
      "Conserva la experiencia comercial anterior dentro de la rama actual.",
      "Permite comparar estructura, copy y madurez comercial frente al V2."
    ],
    isExternal: false
  },
  {
    id: "v2-vanguard",
    name: "Diseño V2 - Vanguard Concept",
    version: "V2",
    concept: "Showroom digital industrial premium y cinematográfico",
    description:
      "La propuesta principal actual con lenguaje más radical, oscuro, arquitectónico e interactivo para una demo comercial de alto impacto.",
    status: "Diseño actual en esta rama",
    baseUrl: "/",
    routes: [
      { label: "Inicio", path: "/" },
      { label: "Productos", path: "/productos" },
      { label: "Nosotros", path: "/nosotros" },
      { label: "Encuéntranos", path: "/encuentranos" },
      { label: "Contacto", path: "/contacto" }
    ],
    badge: "Actual",
    notes: [
      "Usa las rutas principales del proyecto.",
      "Pensado para presentar una evolución de marca más comercial y escenográfica."
    ],
    isExternal: false
  },
  {
    id: "real-reference",
    name: "Web real de referencia",
    version: "Referencia",
    concept: "Sitio oficial de Cerámica Carabobo",
    description:
      "Referencia externa oficial para contrastar navegación, contenido y el salto visual entre la web real y las propuestas internas.",
    status: "Disponible públicamente",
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
      "Abre la web oficial en una nueva pestaña para comparación directa.",
      "Localmente todavía puedes levantar una versión vieja aparte en el puerto 3001 si necesitas esa referencia adicional."
    ],
    isExternal: true
  }
];
