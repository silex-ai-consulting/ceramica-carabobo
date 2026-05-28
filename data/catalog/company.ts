import {
  BadgeCheck,
  Building2,
  Factory,
  Layers3,
  MapPinned,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Warehouse
} from "lucide-react";
import type { Environment, InspirationItem, NavItem, TimelineEvent } from "@/data/catalog/types";
import { withBasePath } from "@/lib/site";

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Productos", href: "/productos" },
  { label: "Encuéntranos", href: "/encuentranos" },
  { label: "Contacto", href: "/contacto" }
];

export const companyProfile = {
  name: "Cerámica Carabobo",
  tagline: "Hecho en Venezuela con los más altos estándares internacionales.",
  headquarters:
    "Av. Lisandro Alvarado junto a La Guacamaya, calle de servicio, Sector C-04, Valencia, estado Carabobo, Venezuela",
  mainPhone: "0241-8134126",
  valenciaPhone: "0241-8134131",
  guacaraPhone: "0245-5715262",
  email: "lapieldetuhogar@ceramica-carabobo.com",
  schedule: "Lunes a miércoles de 9:00 a. m. a 3:00 p. m. · jueves y viernes de 9:00 a. m. a 2:00 p. m.",
  whatsappNumber: "",
  catalogHref: "/productos",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/ceramicacarabobo/" },
    { label: "YouTube", href: "https://youtube.com/@ceramicacarabobo" },
    { label: "TikTok", href: "https://www.tiktok.com/@ceramicacarabobo" }
  ]
};

export const homeMetrics = [
  { value: "1956", label: "origen industrial" },
  { value: "3", label: "plantas en evolución histórica" },
  { value: "60x120", label: "formato XL destacado" },
  { value: "Venezuela", label: "fabricación nacional" }
];

export const brandPillars = [
  {
    title: "Liderazgo industrial",
    copy: "Una marca con historia manufacturera, foco en rendimiento y consistencia para proyectos residenciales y comerciales.",
    icon: Factory
  },
  {
    title: "Diseño con intención comercial",
    copy: "Colecciones pensadas para vender mejor: tonos arquitectónicos, formatos buscados y aplicaciones claras para el cliente final.",
    icon: Sparkles
  },
  {
    title: "Calidad verificable",
    copy: "Fabricación venezolana con ambición internacional, incorporación tecnológica y evolución continua del portafolio.",
    icon: ShieldCheck
  },
  {
    title: "Cobertura nacional",
    copy: "Distribuidores y puntos de atención que acercan el producto al proyecto, al instalador y a la decisión de compra.",
    icon: Warehouse
  }
];

export const commercialBenefits = [
  {
    title: "Formatos que responden al mercado",
    copy: "20x60, 30x60, 60x60 y 60x120 para obra nueva, remodelación y proyectos de alto impacto.",
    icon: Layers3
  },
  {
    title: "Variedad de acabados",
    copy: "Mate, liso, rectificado, estructurado, rústico y brillante para distintos niveles de tráfico y lenguaje visual.",
    icon: BadgeCheck
  },
  {
    title: "Soporte comercial",
    copy: "Catálogo, consulta rápida, cotización por WhatsApp y contacto directo para distribuidores, arquitectos y compradores.",
    icon: PhoneCall
  },
  {
    title: "Presencia corporativa",
    copy: "Una plataforma preparada para mostrar historia, productos, distribuidores y crecimiento de la marca sin depender de un backend.",
    icon: Building2
  }
];

export const largeFormats = [
  "Piezas XL para ambientes más amplios y sofisticados.",
  "Líneas rectificadas para una lectura visual más continua.",
  "Mayor protagonismo en salas, fachadas, comercios y proyectos contemporáneos."
];

export const timeline: TimelineEvent[] = [
  {
    year: "1956",
    title: "Nace la compañía",
    description:
      "Se crea la compañía y comienza una trayectoria que convertiría a Cerámica Carabobo en referente industrial venezolano."
  },
  {
    year: "1957",
    title: "Arranque productivo en Valencia",
    description:
      "La planta original inicia actividades con capacidad instalada para baldosas y una visión clara de desarrollo manufacturero."
  },
  {
    year: "1977",
    title: "Impulso en monococción",
    description:
      "La operación en Guacara fortalece la capacidad productiva con tecnologías y procesos alineados a nuevas demandas."
  },
  {
    year: "1981",
    title: "Alianza con Ceramiche Piemme",
    description:
      "Se consolida una etapa de sofisticación en cerámicas para pared y se incorpora una referencia italiana de prestigio."
  },
  {
    year: "1983",
    title: "Proyección internacional",
    description:
      "La empresa avanza en exportación hacia Estados Unidos y Canadá, ampliando su huella comercial."
  },
  {
    year: "2011",
    title: "Automatización y tecnología Inkjet",
    description:
      "La actualización de hornos y procesos digitales refuerza el compromiso con precisión, innovación y competitividad."
  },
  {
    year: "2016",
    title: "Pioneros en 60x60",
    description:
      "Cerámica Carabobo marca pauta en el mercado nacional al impulsar la fabricación de pisos en 60x60."
  },
  {
    year: "2023",
    title: "Gran formato y rectificado",
    description:
      "Se incorporan piezas XL en 25x120 y 60x120 cm, además de productos 100% rectificados para elevar el portafolio."
  }
];

export const inspirationGallery: InspirationItem[] = [
  {
    name: "Baños serenos",
    environment: "Baño",
    image: withBasePath("/images/hydra-sala.png"),
    description: "Tonos de piedra y lectura sofisticada para baños con sensación hotelera."
  },
  {
    name: "Cocinas luminosas",
    environment: "Cocina",
    image: withBasePath("/images/zeus-cocina.png"),
    description: "Superficies limpias, resistentes y fáciles de integrar con mobiliario contemporáneo."
  },
  {
    name: "Salas con calidez material",
    environment: "Sala",
    image: withBasePath("/images/nogal-sala.png"),
    description: "Vetas tipo madera y porcelánicos con escala para elevar espacios sociales."
  },
  {
    name: "Exteriores de larga vida",
    environment: "Exterior",
    image: withBasePath("/images/aragon-griggio.jpg"),
    description: "Texturas minerales y acabados sobrios para terrazas, accesos y zonas abiertas."
  },
  {
    name: "Fachadas contemporáneas",
    environment: "Fachada",
    image: withBasePath("/images/hero-cipres.jpg"),
    description: "Grandes piezas y tonos neutros para una primera impresión de alto valor."
  },
  {
    name: "Comercios que venden mejor",
    environment: "Comercio",
    image: withBasePath("/images/hero-cipres.jpg"),
    description: "Revestimientos con orden visual, limpieza y una presencia comercial convincente."
  }
];

export const environmentOptions: Environment[] = [
  "Baño",
  "Cocina",
  "Sala",
  "Exterior",
  "Fachada",
  "Comercio"
];

export const distributorHighlights = [
  "Filtro por estado y ciudad",
  "Contacto inmediato por llamada",
  "Ruta preparada para integración futura con mapa real"
];

export const seoDefaults = {
  title: "Cerámica Carabobo | Cerámica premium hecha en Venezuela",
  description:
    "Plataforma comercial premium para Cerámica Carabobo: catálogo, distribuidores, historia, formatos y atención comercial para proyectos residenciales y corporativos.",
  keywords: [
    "Cerámica Carabobo",
    "cerámica en Venezuela",
    "revestimientos cerámicos",
    "pisos y paredes",
    "gran formato",
    "distribuidores de cerámica"
  ]
};
