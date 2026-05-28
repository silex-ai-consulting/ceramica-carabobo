import { products } from "@/data/catalog/products";
import type { Product } from "@/data/catalog/types";

export type V3ProductSeries =
  | "Serie Venezuela"
  | "Grandes formatos"
  | "Piedras comerciales"
  | "Revestimientos comerciales";

export type V3ProductCategory =
  | "Pisos y paredes premium"
  | "Maderas comerciales"
  | "Marmoles y acentos"
  | "Revestimientos de pared";

export type V3CatalogProduct = Product & {
  series: V3ProductSeries;
  category: V3ProductCategory;
  recommendedUse: string;
  availabilityNote: string;
  visualStatus: string;
  specStatus: string;
  storyNote: string;
  seriesBadge?: string;
};

const productEnhancements: Record<
  Product["id"],
  Omit<V3CatalogProduct, keyof Product>
> = {
  zeus: {
    series: "Grandes formatos",
    category: "Pisos y paredes premium",
    recommendedUse: "Salas amplias, cocinas integradas y proyectos comerciales de alto valor percibido.",
    availabilityNote: "Disponibilidad sujeta a lote y programacion comercial.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Lectura mineral limpia para una propuesta institucional contemporanea."
  },
  nogal: {
    series: "Serie Venezuela",
    category: "Maderas comerciales",
    recommendedUse: "Salas, areas sociales y fachadas con tono calido y comercial.",
    availabilityNote: "Material visual sujeto a actualizacion segun la serie activa.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Curaduria temporal para la Serie Venezuela con lenguaje calido y cercano.",
    seriesBadge: "Logotipo textual temporal"
  },
  hydra: {
    series: "Piedras comerciales",
    category: "Marmoles y acentos",
    recommendedUse: "Banos principales, recepciones y puntos focales con mayor sofisticacion.",
    availabilityNote: "Consultar acabados y existencia actual con un asesor.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Una referencia de alto contraste para elevar la lectura premium del catalogo."
  },
  "caura-beige": {
    series: "Serie Venezuela",
    category: "Pisos y paredes premium",
    recommendedUse: "Hogar, comercios ligeros y proyectos que buscan amplitud visual calida.",
    availabilityNote: "Serie destacada para narrativa aniversario y venta institucional.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Neutralidad comercial alineada con la linea visual aniversario.",
    seriesBadge: "Serie destacada"
  },
  "caura-taupe": {
    series: "Serie Venezuela",
    category: "Pisos y paredes premium",
    recommendedUse: "Cocinas, salas y proyectos sobrios con lectura premium comercial.",
    availabilityNote: "Confirmar disponibilidad y formato final con el equipo comercial.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Tono piedra calida para una institucionalidad moderna.",
    seriesBadge: "Serie destacada"
  },
  "caura-gris": {
    series: "Serie Venezuela",
    category: "Pisos y paredes premium",
    recommendedUse: "Banos, comercios y espacios contemporaneos de trafico frecuente.",
    availabilityNote: "Puede integrarse como base para proyectos corporativos o comerciales.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Gris piedra para una lectura sobria, actual y nacional.",
    seriesBadge: "Serie destacada"
  },
  honey: {
    series: "Revestimientos comerciales",
    category: "Revestimientos de pared",
    recommendedUse: "Muros de bano, cocina y acentos con textura suave.",
    availabilityNote: "Material visual por suministrar para todas las caras del producto.",
    visualStatus: "Material visual por suministrar",
    specStatus: "Ficha tecnica pendiente de carga",
    storyNote: "Textura ligera para proyectos de remodelacion y venta por combinacion."
  },
  milan: {
    series: "Revestimientos comerciales",
    category: "Revestimientos de pared",
    recommendedUse: "Paredes de bano, cocina y retail con instalacion limpia.",
    availabilityNote: "Solicitar ficha extendida y disponibilidad de lote para especificacion.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica pendiente de carga",
    storyNote: "Formato muy util para una narrativa mas comercial y clara."
  },
  bari: {
    series: "Revestimientos comerciales",
    category: "Revestimientos de pared",
    recommendedUse: "Revestimiento claro para banos y cocinas con alta legibilidad visual.",
    availabilityNote: "Consultar versiones brillantes y programacion comercial.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica pendiente de carga",
    storyNote: "Una pieza de venta facil para el segmento remodelacion."
  },
  "ontario-ceniza": {
    series: "Grandes formatos",
    category: "Pisos y paredes premium",
    recommendedUse: "Fachadas, salas de gran escala y espacios corporativos sobrios.",
    availabilityNote: "Gran formato sujeto a validacion de disponibilidad actual.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "La cara comercial del formato XL con tono ceniza elegante."
  },
  "ilusion-graphite": {
    series: "Grandes formatos",
    category: "Marmoles y acentos",
    recommendedUse: "Muros de impacto, banos premium y retail con identidad fuerte.",
    availabilityNote: "Consultar existencia y continuidad visual por lote.",
    visualStatus: "Render referencial",
    specStatus: "Ficha tecnica referencial",
    storyNote: "Contraste premium para una propuesta mas sofisticada dentro de V3."
  }
};

export const v3CatalogProducts: V3CatalogProduct[] = products.map((product) => ({
  ...product,
  ...productEnhancements[product.id]
}));

export const v3SeriesOptions = [
  "Serie Venezuela",
  "Grandes formatos",
  "Piedras comerciales",
  "Revestimientos comerciales"
] as const;

export const v3CategoryOptions = [
  "Pisos y paredes premium",
  "Maderas comerciales",
  "Marmoles y acentos",
  "Revestimientos de pared"
] as const;

export const v3AnniversaryHighlights = [
  {
    value: "70 anos",
    label: "de historia industrial",
    copy: "Un aniversario contado desde producto, manufactura y cercania comercial."
  },
  {
    value: "1956",
    label: "inicio de trayectoria",
    copy: "La linea de tiempo arranca desde el origen para reforzar permanencia y liderazgo."
  },
  {
    value: "Serie Venezuela",
    label: "curaduria visible",
    copy: "Presencia editorial dedicada mientras llega el logotema editable definitivo."
  }
] as const;

export const v3CommercialBenefits = [
  {
    title: "Catalogo organizado para vender mejor",
    copy: "Series, categorias, formatos y usos ordenados con lectura comercial inmediata."
  },
  {
    title: "Linea visual mas clara y premium",
    copy: "Fondos crema, blancos calidos, sombras suaves y acentos rojos para una presentacion institucional."
  },
  {
    title: "Acciones comerciales siempre activas",
    copy: "WhatsApp, llamada, correo, maps, filtros, modal de producto y estados locales preparados."
  },
  {
    title: "Contenido honesto cuando falta material",
    copy: "Placeholders premium y mensajes claros para renders, caras y fichas tecnicas pendientes."
  }
] as const;

export const v3SerieVenezuelaProducts = v3CatalogProducts.filter((product) => product.series === "Serie Venezuela");

export const v3GrandFormatProducts = v3CatalogProducts.filter((product) => product.largeFormat);

export const v3CreatorMotives = [
  "Contenido para redes",
  "Cobertura de aniversario",
  "Colaboracion con espacios",
  "Embajador de marca"
] as const;

export const v3ContactMotives = [
  "Cotizacion",
  "Distribucion",
  "Disponibilidad de producto",
  "Visita a showroom",
  "Soporte tecnico",
  "Creadores / contenido"
] as const;

export const v3VideoLinks = [
  {
    title: "Video institucional principal",
    copy: "Bloque preparado para el video introductorio del aniversario dentro del home y nosotros.",
    href: "https://www.youtube.com/watch?v=QjTSYHUnz0w"
  },
  {
    title: "Instagram Ceramica Carabobo",
    copy: "Canal visual para lanzamientos, espacios y narrativa comercial.",
    href: "https://www.instagram.com/ceramicacarabobo/"
  },
  {
    title: "TikTok Ceramica Carabobo",
    copy: "Contenido agil para comunidad, creadores y visibilidad de marca.",
    href: "https://www.tiktok.com/@ceramicacarabobo"
  }
] as const;

export const v3PlantHighlights = [
  "Fabricacion venezolana con lectura institucional moderna.",
  "Cobertura para hogar, comercio, fachadas y proyectos de remodelacion.",
  "Enfoque en especificacion, disponibilidad y claridad comercial."
] as const;
