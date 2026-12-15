/* Carga los clientes desde el CSV y crea sus tarjetas en la portada. */
document.addEventListener("DOMContentLoaded", async () => {
  const rejilla = document.getElementById("rejilla-clientes");
  const estado = document.getElementById("estado-clientes");

  if (!rejilla || !estado) return;

  try {
    const respuesta = await fetch("datos/clientes.csv");
    if (!respuesta.ok) throw new Error("No se ha podido leer el archivo de clientes.");

    const csv = await respuesta.text();
    if (!window.Papa) throw new Error("No se ha podido cargar la librería para leer el CSV.");

    const resultado = Papa.parse(csv, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (encabezado) => encabezado.trim()
    });

    if (resultado.errors.length > 0) {
      console.warn("Avisos al leer clientes.csv:", resultado.errors);
    }

    const clientes = resultado.data.filter((cliente) => cliente.cliente && cliente.cliente.trim());
    rejilla.replaceChildren();

    if (clientes.length === 0) {
      estado.textContent = "No hay clientes disponibles en este momento.";
      rejilla.innerHTML = "";
      return;
    }

    clientes.forEach((cliente) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta-cliente";

      const icono = document.createElement("div");
      icono.className = "cliente-icono";
      icono.setAttribute("aria-hidden", "true");
      icono.textContent = "⚡";

      const nombre = document.createElement("h3");
      nombre.textContent = cliente.cliente.trim();

      const tipo = document.createElement("p");
      tipo.textContent = cliente.tipo ? cliente.tipo.trim() : "Cliente de ARGIA";

      const detalles = document.createElement("div");
      detalles.className = "cliente-detalles";

      if (cliente.municipio) {
        const municipio = document.createElement("span");
        municipio.className = "cliente-etiqueta";
        municipio.textContent = cliente.municipio.trim();
        detalles.appendChild(municipio);
      }

      if (cliente.potencia_contratada_kw) {
        const potencia = document.createElement("span");
        potencia.className = "cliente-etiqueta";
        potencia.textContent = cliente.potencia_contratada_kw.trim() + " kW";
        detalles.appendChild(potencia);
      }

      if (cliente.servicio_monitorizacion) {
        const monitorizacion = document.createElement("span");
        const estaMonitorizado = cliente.servicio_monitorizacion.toLowerCase().includes("sí");
        monitorizacion.className = "cliente-etiqueta" + (estaMonitorizado ? " monitorizado" : "");
        monitorizacion.textContent = estaMonitorizado ? "Monitorización activa" : "Sin monitorización";
        detalles.appendChild(monitorizacion);
      }

      tarjeta.append(icono, nombre, tipo, detalles);
      rejilla.appendChild(tarjeta);
    });

    estado.textContent = clientes.length + " clientes incluidos en el listado de ARGIA.";
  } catch (error) {
    console.error("Error al cargar los clientes:", error);
    rejilla.replaceChildren();
    estado.textContent = "No hay clientes disponibles en este momento.";
  }
});
