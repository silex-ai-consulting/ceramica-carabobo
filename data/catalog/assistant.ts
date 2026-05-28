import type { AssistantRule, StylePreference } from "@/data/catalog/types";

export const styleOptions: StylePreference[] = [
  "Moderno",
  "Cálido",
  "Lujo",
  "Rústico",
  "Minimalista",
  "Clásico"
];

export const assistantRules: AssistantRule[] = [
  {
    environment: "Baño",
    style: "Lujo",
    intro: "Para un baño de lectura premium conviene trabajar superficies con profundidad y reflejo controlado.",
    productSlugs: ["hydra", "ilusion-graphite", "bari"]
  },
  {
    environment: "Baño",
    style: "Minimalista",
    intro: "Un baño minimalista pide bases claras, juntas limpias y poca saturación visual.",
    productSlugs: ["caura-beige", "caura-gris", "milan"]
  },
  {
    environment: "Cocina",
    style: "Moderno",
    intro: "En cocina conviene priorizar superficies limpias, tonos sobrios y formatos fáciles de combinar.",
    productSlugs: ["zeus", "caura-taupe", "milan"]
  },
  {
    environment: "Cocina",
    style: "Cálido",
    intro: "Para una cocina cálida funcionan muy bien texturas de madera, piedra suave y revestimientos de pared acogedores.",
    productSlugs: ["nogal", "honey", "caura-beige"]
  },
  {
    environment: "Sala",
    style: "Moderno",
    intro: "Las salas contemporáneas se benefician de grandes formatos, neutralidad y continuidad visual.",
    productSlugs: ["zeus", "ontario-ceniza", "caura-gris"]
  },
  {
    environment: "Sala",
    style: "Clásico",
    intro: "Si buscas una sala de vigencia larga, conviene mezclar tonos nobles y calidez controlada.",
    productSlugs: ["nogal", "caura-taupe", "hydra"]
  },
  {
    environment: "Exterior",
    style: "Rústico",
    intro: "En exteriores se valora una textura con carácter, tono natural y sensación durable.",
    productSlugs: ["nogal", "ontario-ceniza", "caura-gris"]
  },
  {
    environment: "Fachada",
    style: "Minimalista",
    intro: "Una fachada premium necesita escala, lectura limpia y tonos minerales muy controlados.",
    productSlugs: ["ontario-ceniza", "zeus", "caura-gris"]
  },
  {
    environment: "Comercio",
    style: "Lujo",
    intro: "Para retail premium conviene una base cerámica que proyecte limpieza, orden y sofisticación inmediata.",
    productSlugs: ["ilusion-graphite", "hydra", "zeus"]
  },
  {
    environment: "Comercio",
    style: "Moderno",
    intro: "En comercios de alto tráfico suele funcionar una paleta neutra con materiales de lectura contemporánea.",
    productSlugs: ["zeus", "caura-gris", "ontario-ceniza"]
  }
];
