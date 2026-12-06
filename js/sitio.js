// Comportamiento mínimo del sitio. Sin dependencias, sin datos externos,
// sin innerHTML: todo el texto se asigna con textContent (ver docs/03).
"use strict";

// Menú en celulares
const boton = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");
if (boton && menu) {
  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", String(abierto));
  });
  menu.addEventListener("click", (e) => {
    if (e.target instanceof HTMLAnchorElement) {
      menu.classList.remove("abierto");
      boton.setAttribute("aria-expanded", "false");
    }
  });
}

// Botones de copiar (número de cuenta, etc.)
document.querySelectorAll("[data-copiar]").forEach((b) => {
  b.addEventListener("click", async () => {
    const destino = document.getElementById(b.dataset.copiar);
    const estado = document.getElementById(b.dataset.estado);
    if (!destino) return;
    const texto = destino.textContent.replace(/\s+/g, "");
    try {
      await navigator.clipboard.writeText(texto);
      if (estado) estado.textContent = "Número copiado: " + texto;
    } catch {
      if (estado) estado.textContent = "No se pudo copiar. El número es " + texto;
    }
  });
});

// Año del pie de página
const anio = document.getElementById("anio");
if (anio) anio.textContent = String(new Date().getFullYear());
