import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.DEMO_URL ?? "http://localhost:3000";
const outDir = path.resolve("demo/recordings");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function slowScroll(page, target, steps = 40, delay = 190) {
  const start = await page.evaluate(() => window.scrollY);
  for (let i = 1; i <= steps; i += 1) {
    const y = start + (target - start) * (i / steps);
    await page.evaluate((nextY) => window.scrollTo({ top: nextY, behavior: "auto" }), y);
    await wait(delay);
  }
}

async function clickIfVisible(page, selector, pause = 1800) {
  const locator = page.locator(selector).first();
  if (await locator.isVisible()) {
    await locator.click();
    await wait(pause);
  }
}

async function addCursor(page) {
  await page.addStyleTag({
    content: `
      .demo-cursor {
        position: fixed;
        z-index: 999999;
        width: 22px;
        height: 22px;
        border: 2px solid #f3efe7;
        border-radius: 999px;
        background: rgba(148, 0, 3, 0.45);
        box-shadow: 0 0 0 8px rgba(184, 115, 69, 0.16);
        pointer-events: none;
        transform: translate(-50%, -50%);
        transition: left .35s ease, top .35s ease, transform .18s ease;
      }
      .demo-caption {
        position: fixed;
        left: 32px;
        bottom: 28px;
        z-index: 999998;
        max-width: 520px;
        border: 1px solid rgba(243,239,231,.14);
        border-radius: 18px;
        padding: 14px 16px;
        color: #f3efe7;
        background: rgba(7,7,6,.72);
        backdrop-filter: blur(18px);
        font: 600 14px/1.45 Inter, system-ui, sans-serif;
      }
    `
  });
  await page.evaluate(() => {
    const cursor = document.createElement("div");
    cursor.className = "demo-cursor";
    cursor.style.left = "92%";
    cursor.style.top = "8%";
    document.body.appendChild(cursor);

    const caption = document.createElement("div");
    caption.className = "demo-caption";
    caption.textContent = "Demo navegable Cerámica Carabobo";
    document.body.appendChild(caption);
  });
}

async function moveCursor(page, x, y, caption) {
  await page.evaluate(
    ({ x: nextX, y: nextY, captionText }) => {
      const cursor = document.querySelector(".demo-cursor");
      const caption = document.querySelector(".demo-caption");
      if (cursor) {
        cursor.style.left = `${nextX}px`;
        cursor.style.top = `${nextY}px`;
      }
      if (caption && captionText) caption.textContent = captionText;
    },
    { x, y, captionText: caption }
  );
  await wait(900);
}

await fs.mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  recordVideo: { dir: outDir, size: { width: 1440, height: 900 } }
});

const page = await context.newPage();
await page.goto(baseUrl, { waitUntil: "networkidle" });
await addCursor(page);

await wait(2200);
await moveCursor(page, 1230, 42, "Botón principal: Explorar productos abre el catálogo visual.");
await wait(2200);
await moveCursor(page, 270, 610, "CTA: Explorar colecciones lleva a /productos.");
await wait(1800);
await moveCursor(page, 440, 610, "CTA: Encontrar distribuidores baja a puntos de venta.");
await wait(1800);
await moveCursor(page, 170, 750, "Tarjetas de posicionamiento: Diseño, Textura, Precisión y Venezuela.");
await wait(2200);

await slowScroll(page, 850, 34, 170);
await moveCursor(page, 500, 500, "Manifiesto de marca: superficies que transforman espacios.");
await wait(3300);

await slowScroll(page, 1650, 42, 155);
await moveCursor(page, 250, 720, "Colección Zeus: superficie clara para amplitud visual.");
await wait(1700);
await moveCursor(page, 720, 720, "Colección Nogal: textura cálida tipo madera.");
await wait(1700);
await moveCursor(page, 1130, 720, "Colección Hydra: contraste y veta sofisticada.");
await wait(2500);

await slowScroll(page, 2550, 46, 145);
await moveCursor(page, 260, 510, "Experiencia por espacio: vender por aplicación, no solo por producto.");
await wait(1800);
await moveCursor(page, 705, 510, "Cocinas, baños, salas, fachadas, comercios y exteriores.");
await wait(3300);

await slowScroll(page, 3550, 48, 145);
await moveCursor(page, 420, 540, "Visualizador IA conceptual: subir foto, elegir colección y comparar antes/después.");
await wait(2800);
await moveCursor(page, 1010, 475, "Selector de colecciones y mockup before/after.");
await wait(3600);

await slowScroll(page, 4500, 46, 145);
await moveCursor(page, 330, 520, "Portal para arquitectos: catálogos, texturas, especificaciones y muestras.");
await wait(3900);

await slowScroll(page, 5350, 44, 150);
await moveCursor(page, 720, 470, "Tecnología y calidad: precisión industrial, diseño contemporáneo y calidad exigente.");
await wait(3900);

await slowScroll(page, 6250, 44, 145);
await moveCursor(page, 330, 560, "Distribuidores: Ubicación de tiendas y Quiero ser distribuidor.");
await wait(2500);
await moveCursor(page, 1010, 535, "Mapa placeholder listo para Google Maps, Mapbox o base de datos real.");
await wait(3200);

await slowScroll(page, 7100, 44, 145);
await moveCursor(page, 445, 610, "Redes sociales: Instagram, YouTube y TikTok con contenido educativo.");
await wait(3200);

await slowScroll(page, 7900, 38, 145);
await moveCursor(page, 350, 570, "Footer: contacto, dirección, teléfono, menú y CTAs finales.");
await wait(3000);

await page.goto(`${baseUrl}/productos`, { waitUntil: "networkidle" });
await wait(1800);
await moveCursor(page, 460, 620, "Página /productos: galería de colecciones con filtros visuales.");
await wait(2500);

for (const label of ["Cocinas", "Baños", "Salas", "Comercios"]) {
  await clickIfVisible(page, `button:has-text("${label}")`, 1600);
}
await clickIfVisible(page, `button:has-text("Todos")`, 1000);

await moveCursor(page, 250, 760, "Al seleccionar una colección, se actualiza la ficha individual.");
await clickIfVisible(page, `button:has-text("Nogal")`, 1700);
await moveCursor(page, 1050, 760, "Ficha simulada: imagen, descripción, specs, tags y CTAs.");
await wait(2400);
await clickIfVisible(page, `button:has-text("Hydra")`, 1700);
await wait(1800);
await moveCursor(page, 960, 815, "Solicitar información y Dónde comprar conectarán con CRM, WhatsApp o distribuidores.");
await wait(3600);

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(baseUrl, { waitUntil: "networkidle" });
await addCursor(page);
await wait(1800);
await moveCursor(page, 350, 40, "Vista mobile: menú compacto con las mismas rutas principales.");
await clickIfVisible(page, "button[aria-label='Abrir menú']", 2200);
await wait(2500);

await context.close();
await browser.close();
