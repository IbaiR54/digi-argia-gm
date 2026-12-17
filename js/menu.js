const barra = document.querySelector(".barra");
const botonMenu = document.querySelector(".menu-boton");
const menu = document.querySelector("#menu-principal");
const textoBoton = botonMenu.querySelector(".solo-lectura");

function actualizarMenu(estaAbierto) {
  botonMenu.setAttribute("aria-expanded", String(estaAbierto));
  barra.classList.toggle("menu-abierto", estaAbierto);
  textoBoton.textContent = estaAbierto ? "Cerrar menú" : "Abrir menú";
}

botonMenu.addEventListener("click", () => {
  const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
  actualizarMenu(!estaAbierto);
});

function cerrarMenu() {
  actualizarMenu(false);
}

// Al elegir una página, el menú móvil se cierra antes de navegar.
menu.addEventListener("click", (evento) => {
  if (evento.target instanceof Element && evento.target.closest("a")) {
    cerrarMenu();
  }
});

// La tecla Escape cierra el desplegable y devuelve el foco al botón.
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && botonMenu.getAttribute("aria-expanded") === "true") {
    cerrarMenu();
    botonMenu.focus();
  }
});

window.matchMedia("(min-width: 1101px)").addEventListener("change", (evento) => {
  if (evento.matches) {
    cerrarMenu();
  }
});
