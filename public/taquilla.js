import { conciertos } from './eventos.js';

if (sessionStorage.getItem('sesionTaquilla') !== 'activa') {
  location.replace('index.html');
} else {
  iniciarTaquilla();
}

function iniciarTaquilla() {
  const buscar = (selector) => document.querySelector(selector);
  const registro = buscar('#registro');
  const pago = buscar('#pago');
  const estado = buscar('#estado');
  const resumen = buscar('#resumen');
  const detalle = buscar('#detalle');
  const nueva = buscar('#nueva');
  const registrar = buscar('#registrar');
  const selector = registro.elements.evento;
  const claveVentas = 'ritmosDelValle.ventas.v1';
  const moneda = new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0,
  });

  let compra = null;
  let posicion = 0;
  let pausado = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const leerVentas = () => JSON.parse(localStorage.getItem(claveVentas) ?? '[]');
  const disponibilidad = (evento, ventas) => evento.aforo - ventas
    .filter((venta) => venta.evento === evento.id)
    .reduce((total, venta) => total + venta.cantidad, 0);

  function actualizarEventos() {
    const ventas = leerVentas();
    const seleccionado = selector.value;
    selector.replaceChildren(...conciertos.map((evento) =>
      new Option(evento.nombre + ' — ' + disponibilidad(evento, ventas) + ' disponibles', evento.id)
    ));
    if (seleccionado) selector.value = seleccionado;
    buscar('#cartelera').replaceChildren(...conciertos.map((evento) => {
      const slide = document.createElement('article');
      slide.className = 'evento';
      const foto = document.createElement('img');
      foto.src = 'imagenes/' + evento.imagen;
      foto.alt = '';
      const titulo = document.createElement('h2');
      titulo.textContent = evento.nombre;
      const texto = document.createElement('p');
      texto.textContent = evento.fecha + ' · ' + evento.lugar + ' · ' +
        moneda.format(evento.precio) + ' · ' + disponibilidad(evento, ventas) + ' disponibles';
      const ficha = document.createElement('div');
      ficha.append(titulo, texto);
      slide.append(foto, ficha);
      return slide;
    }));
    mover(0);
  }

  function mover(direccion) {
    posicion = (posicion + direccion + conciertos.length) % conciertos.length;
    buscar('#cartelera').style.transform = 'translateX(-' + posicion * 100 + '%)';
    Array.from(buscar('#cartelera').children).forEach((slide, indice) => {
      slide.setAttribute('aria-hidden', indice !== posicion ? 'true' : 'false');
    });
  }

  function mostrarComprobante(evento, metodo = 'Pendiente') {
    detalle.textContent = metodo === 'Pendiente' ? 'Compra registrada. Selecciona el medio de pago.' : 'Compra confirmada.';
    const filas = [
      ['Cliente', compra.nombre + ' ' + compra.apellido],
      ['Cédula', compra.cedula],
      ['Concierto', evento.nombre],
      ['Cantidad', compra.cantidad],
      ['Total', moneda.format(evento.precio * compra.cantidad)],
      ['Pago', metodo],
    ];
    resumen.replaceChildren(...filas.flatMap(([etiqueta, valor]) => {
      const titulo = document.createElement('dt');
      const dato = document.createElement('dd');
      titulo.textContent = etiqueta;
      dato.textContent = valor;
      return [titulo, dato];
    }));
  }

  document.querySelectorAll('[data-seccion]').forEach((boton) => {
    boton.addEventListener('click', () => {
      document.querySelectorAll('[data-seccion]').forEach((tab) => tab.removeAttribute('aria-current'));
      boton.setAttribute('aria-current', 'page');
      buscar('#eventos').hidden = boton.dataset.seccion !== 'eventos';
      buscar('#compras').hidden = boton.dataset.seccion !== 'compras';
    });
  });

  buscar('#salir').addEventListener('click', () => {
    sessionStorage.removeItem('sesionTaquilla');
    location.replace('index.html');
  });

  buscar('#anterior').addEventListener('click', () => mover(-1));
  buscar('#siguiente').addEventListener('click', () => mover(1));
  const pausa = buscar('#pausa');
  function rotularPausa() {
    pausa.textContent = pausado ? 'Reanudar carrusel' : 'Pausar carrusel';
  }
  pausa.addEventListener('click', () => {
    pausado = !pausado;
    rotularPausa();
  });
  rotularPausa();
  setInterval(() => {
    if (!pausado && !document.hidden && !buscar('#eventos').hidden) mover(1);
  }, 5500);

  function restriccion(datos, evento, ventas) {
    const acumulado = ventas.filter((venta) => venta.cedula === datos.cedula)
      .reduce((total, venta) => total + venta.cantidad, 0);
    if (acumulado + datos.cantidad > 3) return 'Esta cédula supera el máximo acumulado de tres boletas.';
    if (datos.cantidad > disponibilidad(evento, ventas)) return 'El concierto no tiene suficientes boletas disponibles.';
    return '';
  }

  registro.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(registro));
    datos.nombre = datos.nombre.trim();
    datos.apellido = datos.apellido.trim();
    datos.cedula = datos.cedula.replace(/^0+(?=\d)/, '');
    datos.cantidad = Number(datos.cantidad);
    const nombreValido = /^[\p{L}][\p{L}\p{M} -]*$/u;
    if (!nombreValido.test(datos.nombre) || !nombreValido.test(datos.apellido)) {
      estado.textContent = 'Escribe el nombre y el apellido usando letras.';
      return;
    }
    if (datos.cantidad === 0) {
      estado.textContent = 'Venta en cero. No se descontaron boletas.';
      return;
    }
    const evento = conciertos.find((opcion) => opcion.id === datos.evento);
    estado.textContent = restriccion(datos, evento, leerVentas());
    if (estado.textContent) return;

    compra = datos;
    registrar.disabled = true;
    pago.disabled = false;
    nueva.hidden = false;
    mostrarComprobante(evento);
    pago.focus();
  });

  pago.addEventListener('change', async () => {
    if (!compra || !pago.value) return;
    pago.disabled = true;
    nueva.disabled = true;
    const datos = compra;
    const metodo = pago.value;
    const evento = conciertos.find((opcion) => opcion.id === datos.evento);

    const confirmar = () => {
      const ventas = leerVentas();
      const problema = restriccion(datos, evento, ventas);
      if (problema) return problema;
      ventas.push({ evento: datos.evento, cedula: datos.cedula, cantidad: datos.cantidad });
      localStorage.setItem(claveVentas, JSON.stringify(ventas));
      return '';
    };

    try {
      const problema = navigator.locks
        ? await navigator.locks.request(claveVentas, confirmar)
        : confirmar();
      if (problema) {
        reiniciar();
        estado.textContent = problema;
        actualizarEventos();
        return;
      }
      mostrarComprobante(evento, metodo);
      compra = null;
      estado.textContent = 'Boletas registradas correctamente.';
      actualizarEventos();
    } catch {
      pago.value = '';
      pago.disabled = false;
      estado.textContent = 'La venta no se pudo guardar. Vuelve a intentar.';
    } finally {
      nueva.disabled = false;
    }
  });

  function reiniciar() {
    registro.reset();
    compra = null;
    pago.value = '';
    pago.disabled = true;
    registrar.disabled = false;
    nueva.hidden = true;
    estado.textContent = '';
    resumen.replaceChildren();
    detalle.textContent = 'Aquí aparecerá la compra registrada.';
  }
  nueva.addEventListener('click', reiniciar);
  window.addEventListener('storage', (evento) => {
    if (evento.key === claveVentas) actualizarEventos();
  });
  actualizarEventos();
}
