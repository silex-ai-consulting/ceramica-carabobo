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
    name: "Diseno Original - Primera propuesta cargada",
    version: "Original",
    concept: "Concepto editorial oscuro y atmosferico",
    description:
      "La primera direccion visual del proyecto, preservada dentro de la misma app con navegacion completa y acceso publico.",
    status: "Integrado en esta app",
    baseUrl: "/designs/original",
    routes: [
      { label: "Home", path: "/designs/original" },
      { label: "Productos", path: "/designs/original/productos" },
      { label: "Nosotros", path: "/designs/original/nosotros" },
      { label: "Encuentranos", path: "/designs/original/encuentranos" },
      { label: "Contacto", path: "/designs/original/contacto" }
    ],
    badge: "Preservado",
    notes: [
      "Mantiene la estetica con la que arranco la propuesta antes de las iteraciones posteriores.",
      "Ideal para mostrar el punto de partida conceptual ya integrado en la demo publica."
    ],
    isExternal: false
  },
  {
    id: "v1-corporate-premium",
    name: "Diseno V1 - Corporate Premium Concept",
    version: "V1",
    concept: "Propuesta corporativa premium, comercial y funcional",
    description:
      "La version V1 preservada dentro de esta misma app con catalogo, distribuidores, asistente y formularios comerciales.",
    status: "Integrado en esta app",
    baseUrl: "/designs/v1",
    routes: [
      { label: "Home", path: "/designs/v1" },
      { label: "Productos", path: "/designs/v1/productos" },
      { label: "Nosotros", path: "/designs/v1/nosotros" },
      { label: "Encuentranos", path: "/designs/v1/encuentranos" },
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
    name: "Diseno V2 - Vanguard Concept",
    version: "V2",
    concept: "Showroom digital industrial premium y cinematografico",
    description:
      "La propuesta principal actual con lenguaje mas radical, oscuro, arquitectonico e interactivo para una demo comercial de alto impacto.",
    status: "Diseno actual en esta rama",
    baseUrl: "/",
    routes: [
      { label: "Home", path: "/" },
      { label: "Productos", path: "/productos" },
      { label: "Nosotros", path: "/nosotros" },
      { label: "Encuentranos", path: "/encuentranos" },
      { label: "Contacto", path: "/contacto" }
    ],
    badge: "Actual",
    notes: [
      "Usa las rutas principales del proyecto.",
      "Pensado para presentar una evolucion de marca mas comercial y escenografica."
    ],
    isExternal: false
  },
  {
    id: "v3-anniversary-commercial",
    name: "Diseno V3 - Anniversary Commercial Concept",
    version: "V3",
    concept: "Propuesta clara, calida y comercial basada en 70 aniversario, catalogo por series y estructura alineada al alcance cotizado.",
    description:
      "La nueva propuesta aniversario con paleta V1 dominante, Serie Venezuela visible, fichas de producto y estructura pensada para presentar el alcance cotizado al cliente.",
    status: "Nuevo diseno integrado en esta rama",
    baseUrl: "/designs/v3",
    routes: [
      { label: "Home", path: "/designs/v3" },
      { label: "Productos", path: "/designs/v3/productos" },
      { label: "Nosotros", path: "/designs/v3/nosotros" },
      { label: "Encuentranos", path: "/designs/v3/encuentranos" },
      { label: "Contacto", path: "/designs/v3/contacto" }
    ],
    badge: "Nuevo",
    notes: [
      "70 aniversario.",
      "Serie Venezuela.",
      "Catalogo por series, categorias y formatos.",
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
    concept: "Sitio oficial de Ceramica Carabobo",
    description:
      "Referencia externa oficial para contrastar navegacion, contenido y el salto visual entre la web real y las propuestas internas.",
    status: "Disponible publicamente",
    baseUrl: "https://ceramica-carabobo.com",
    routes: [
      { label: "Home", path: "/" },
      { label: "Productos", path: "/productos/" },
      { label: "Nosotros", path: "/nosotros/" },
      { label: "Encuentranos", path: "/encuentranos/" },
      { label: "Contacto", path: "/contacto/" }
    ],
    badge: "Externo",
    notes: [
      "Abre la web oficial en una nueva pestana para comparacion directa.",
      "La demo publica integrada ya no depende de una instancia vieja en localhost."
    ],
    isExternal: true
  }
];
