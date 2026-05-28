import { companyProfile } from "@/data/catalog/company";
import type { Product } from "@/data/catalog/types";

export function slugToLabel(value: string) {
  return value
    .split("-")
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
    .join(" ");
}

export function buildWhatsAppLink(message: string) {
  const encodedMessage = encodeURIComponent(message);

  if (companyProfile.whatsappNumber) {
    const phone = companyProfile.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodedMessage}`;
  }

  return `https://wa.me/?text=${encodedMessage}`;
}

export function buildProductInquiry(product: Product) {
  return buildWhatsAppLink(
    `Hola, quiero consultar disponibilidad y cotización para ${product.name} (${product.format}) de Cerámica Carabobo.`
  );
}

export function buildAssistantShare(selection: string) {
  return buildWhatsAppLink(
    `Hola, esta es mi selección sugerida del Asistente de Diseño Cerámico de Cerámica Carabobo: ${selection}.`
  );
}

export function buildMailtoLink({
  subject,
  body
}: {
  subject: string;
  body: string;
}) {
  return `mailto:${companyProfile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function estimateCoverage(area: number, product: Product, wasteFactor = 0.1) {
  const adjustedArea = Number((area * (1 + wasteFactor)).toFixed(2));
  const boxes = Math.ceil(adjustedArea / product.boxCoverageM2);

  return {
    adjustedArea,
    boxes,
    boxCoverageM2: product.boxCoverageM2
  };
}
