import {
  BadgeCheck,
  Bath,
  Building2,
  ChefHat,
  Factory,
  Home,
  Landmark,
  Layers3,
  MapPin,
  Palette,
  PanelTop,
  Ruler,
  Store,
  SunMedium,
  WandSparkles
} from "lucide-react";
import { withBasePath } from "@/lib/site";

export const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Productos", href: "/productos" },
  { label: "Inspiración", href: "/#espacios" },
  { label: "Arquitectos", href: "/#arquitectos" },
  { label: "Distribuidores", href: "/#distribuidores" },
  { label: "Contacto", href: "/#contacto" }
];

export const contact = {
  address:
    "Av. Lisandro Alvarado junto la Guacamaya, calle de Servicio, Sector C-04, Valencia, Edo. Carabobo, Venezuela",
  phone: "0241-8134126",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/ceramicacarabobo/" },
    { label: "YouTube", href: "https://youtube.com/@ceramicacarabobo" },
    { label: "TikTok", href: "https://www.tiktok.com/@ceramicacarabobo" }
  ]
};

export const collections = [
  {
    name: "Zeus",
    slug: "zeus",
    image: withBasePath("/images/zeus-cocina.png"),
    tone: "Piedra clara, luminosa y precisa",
    spaces: ["Cocinas", "Baños", "Comercios"],
    description:
      "Una superficie de carácter mineral para cocinas, baños y proyectos que necesitan amplitud visual, limpieza y presencia arquitectónica.",
    tags: ["Revestimiento", "Formato moderno", "Interior", "Diseño arquitectónico"],
    specs: ["Acabado mate", "Uso residencial y comercial", "Fácil mantenimiento"]
  },
  {
    name: "Nogal",
    slug: "nogal",
    image: withBasePath("/images/nogal-sala.png"),
    tone: "Madera cálida con lectura contemporánea",
    spaces: ["Salas", "Exteriores", "Fachadas"],
    description:
      "Una interpretación cálida y elegante de la madera, pensada para salas, áreas sociales y ambientes que buscan textura sin perder sobriedad.",
    tags: ["Revestimiento", "Formato moderno", "Interior", "Diseño arquitectónico"],
    specs: ["Textura natural", "Apariencia madera", "Alta versatilidad"]
  },
  {
    name: "Hydra",
    slug: "hydra",
    image: withBasePath("/images/hydra-sala.png"),
    tone: "Mármol oscuro de expresión sofisticada",
    spaces: ["Baños", "Comercios", "Salas"],
    description:
      "Una colección de contraste profundo para espacios con intención: recepciones, baños principales, salas y comercios de alto impacto.",
    tags: ["Revestimiento", "Formato moderno", "Interior", "Diseño arquitectónico"],
    specs: ["Veta expresiva", "Alto contraste", "Estética premium"]
  }
];

export const spaces = [
  { name: "Cocinas", icon: ChefHat, image: withBasePath("/images/zeus-cocina.png"), copy: "Superficies luminosas, resistentes y fáciles de combinar con mobiliario contemporáneo." },
  { name: "Baños", icon: Bath, image: withBasePath("/images/hydra-sala.png"), copy: "Texturas que convierten rutinas diarias en ambientes limpios, táctiles y memorables." },
  { name: "Salas", icon: Home, image: withBasePath("/images/nogal-sala.png"), copy: "Revestimientos que aportan escala, continuidad visual y una sensación cálida de arquitectura interior." },
  { name: "Fachadas", icon: Landmark, image: withBasePath("/images/aragon-griggio.jpg"), copy: "Lecturas minerales e industriales para renovar la primera impresión de un proyecto." },
  { name: "Comercios", icon: Store, image: withBasePath("/images/hero-cipres.jpg"), copy: "Materialidad durable para experiencias comerciales con identidad, orden y presencia." },
  { name: "Exteriores", icon: SunMedium, image: withBasePath("/images/aragon-griggio.jpg"), copy: "Acabados sobrios para terrazas, accesos y zonas abiertas con carácter permanente." }
];

export const pillars = [
  { title: "Precisión industrial", icon: Factory, text: "Procesos pensados para consistencia, rendimiento y confianza en cada proyecto." },
  { title: "Diseño contemporáneo", icon: Palette, text: "Formatos y texturas alineados con interiores modernos y arquitectura venezolana actual." },
  { title: "Calidad exigente", icon: BadgeCheck, text: "Hecho en Venezuela con los más altos estándares internacionales." }
];

export const architectTools = [
  { label: "Catálogos técnicos", icon: PanelTop },
  { label: "Texturas", icon: Layers3 },
  { label: "Especificaciones", icon: Ruler },
  { label: "Formatos", icon: Building2 },
  { label: "Asesoría para proyectos", icon: WandSparkles },
  { label: "Solicitud de muestras", icon: MapPin }
];

export const productFilters = ["Todos", "Cocinas", "Baños", "Salas", "Fachadas", "Comercios", "Exteriores"];
