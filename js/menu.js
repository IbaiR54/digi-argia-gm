// Menú móvil compartido de ARGIA.
document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (!boton || !menu) return;

  // Abre y cierra el menú al pulsar el botón de tres líneas.
  boton.addEventListener("click", () => {
    const abierto = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!abierto));
    boton.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("abierto", !abierto);
  });

  // En móvil, al elegir una sección se cierra el menú.
  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú");
      menu.classList.remove("abierto");
    });
  });
});
