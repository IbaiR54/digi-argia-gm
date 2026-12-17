const rejillaClientes = document.querySelector("#rejilla-clientes");

function mostrarMensajeClientes(mensaje) {
  const aviso = document.createElement("p");
  aviso.className = "estado-clientes";
  aviso.textContent = mensaje;
  rejillaClientes.replaceChildren(aviso);
  rejillaClientes.setAttribute("aria-busy", "false");
}

function crearIconoCliente() {
  const icono = document.createElement("span");
  icono.className = "cliente-icono";
  icono.setAttribute("aria-hidden", "true");
  icono.textContent = "⚡";
  return icono;
}

function añadirDato(tarjeta, texto) {
  if (!texto) return;

  const dato = document.createElement("span");
  dato.className = "cliente-dato";
  dato.textContent = texto;
  tarjeta.append(dato);
}

function crearTarjetaCliente(cliente) {
  const nombre = cliente.cliente.trim();
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-cliente";

  const cabecera = document.createElement("div");
  cabecera.className = "cliente-cabecera";

  const rutaImagen = cliente.imagen || cliente.ruta_imagen || cliente.imagen_url || cliente.foto;
  if (rutaImagen) {
    const imagen = document.createElement("img");
    imagen.className = "cliente-imagen";
    imagen.src = rutaImagen;
    imagen.alt = `Imagen de ${nombre}`;
    imagen.addEventListener("error", () => {
      console.error(`No se pudo cargar la imagen del cliente "${nombre}".`);
      imagen.replaceWith(crearIconoCliente());
    }, { once: true });
    cabecera.append(imagen);
  } else {
    cabecera.append(crearIconoCliente());
  }

  const identidad = document.createElement("div");
  const titulo = document.createElement("h3");
  titulo.textContent = nombre;
  identidad.append(titulo);

  if (cliente.tipo) {
    const actividad = document.createElement("p");
    actividad.className = "cliente-tipo";
    actividad.textContent = cliente.tipo;
    identidad.append(actividad);
  }

  cabecera.append(identidad);
  tarjeta.append(cabecera);

  const datos = document.createElement("div");
  datos.className = "cliente-datos";
  añadirDato(datos, cliente.municipio);

  if (cliente.potencia_contratada_kw) {
    const potencia = Number(cliente.potencia_contratada_kw.replace(",", "."));
    const potenciaVisible = Number.isFinite(potencia)
      ? new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(potencia)
      : cliente.potencia_contratada_kw;
    añadirDato(datos, `${potenciaVisible} kW contratados`);
  }

  tarjeta.append(datos);

  if (cliente.servicio_monitorizacion) {
    const monitorizacion = document.createElement("p");
    monitorizacion.className = "cliente-monitorizacion";
    monitorizacion.textContent = `Monitorización: ${cliente.servicio_monitorizacion}`;
    tarjeta.append(monitorizacion);
  }

  return tarjeta;
}

if (!rejillaClientes) {
  console.error("No se encontró el espacio para mostrar las tarjetas de clientes.");
} else if (typeof Papa === "undefined") {
  console.error("No se pudo cargar PapaParse para leer el archivo de clientes.");
  mostrarMensajeClientes("No hay clientes disponibles.");
} else {
  // La ruta relativa también funciona cuando el sitio está publicado en GitHub Pages.
  Papa.parse("datos/clientes.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete(resultado) {
      if (resultado.errors.length > 0) {
        console.error("Se encontraron errores al leer clientes.csv:", resultado.errors);
      }

      const clientes = resultado.data.filter((cliente) => cliente.cliente?.trim());
      if (clientes.length === 0) {
        mostrarMensajeClientes("No hay clientes disponibles.");
        return;
      }

      rejillaClientes.replaceChildren(...clientes.map(crearTarjetaCliente));
      rejillaClientes.setAttribute("aria-busy", "false");
    },
    error(error) {
      console.error("No se pudo leer datos/clientes.csv:", error);
      mostrarMensajeClientes("No hay clientes disponibles.");
    }
  });
}
