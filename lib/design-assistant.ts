import { products } from "@/data/catalog/products";
import type { Environment, Product, StylePreference } from "@/data/catalog/types";

export type AssistantPriority =
  | "Fácil limpieza"
  | "Resistencia"
  | "Textura"
  | "Brillo"
  | "Gran formato"
  | "Presupuesto";

export const assistantPriorities: AssistantPriority[] = [
  "Fácil limpieza",
  "Resistencia",
  "Textura",
  "Brillo",
  "Gran formato",
  "Presupuesto"
];

export function getDesignRecommendations({
  environment,
  style,
  priority
}: {
  environment: Environment;
  style: StylePreference;
  priority: AssistantPriority;
}) {
  const scored = products
    .map((product) => ({
      product,
      score: getRecommendationScore(product, environment, style, priority)
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((item) => item.product);
}

function getRecommendationScore(
  product: Product,
  environment: Environment,
  style: StylePreference,
  priority: AssistantPriority
) {
  let score = 0;

  if (product.environments.includes(environment)) score += 4;
  if (product.style === style) score += 3;

  if (priority === "Fácil limpieza" && (product.finishes.includes("Liso") || product.finishes.includes("Mate"))) {
    score += 2;
  }

  if (priority === "Resistencia" && (product.uses.includes("Comercios") || product.uses.includes("Exteriores"))) {
    score += 2;
  }

  if (priority === "Textura" && (product.finishes.includes("Estructurado") || product.finishes.includes("Rústico"))) {
    score += 2;
  }

  if (priority === "Brillo" && product.finishes.includes("Brillante")) {
    score += 2;
  }

  if (priority === "Gran formato" && product.largeFormat) {
    score += 3;
  }

  if (priority === "Presupuesto" && (product.format === "20x60" || product.format === "30x60")) {
    score += 2;
  }

  return score;
}
