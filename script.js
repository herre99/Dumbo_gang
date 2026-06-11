const configuracion = {
  textos: {
    mastoTitulo: "Folículos restantes para la calvicie total",
    mastoChiste: "Cada refresh es una plegaria al Tio Nacho.",
    facuDespierto: "Facu está despierto",
    facuDormido: "Facu está dormido"
  },
  imagenes: {
    masto: "assets/masto-bg.jpg",
    facu: "assets/facu-bg.jpg"
  },
  fechaInicio: "2026-01-01",
  foliculosIniciales: 60000,
  perdidaPorDia: 37
};

const zonaHorariaArgentina = "America/Argentina/Buenos_Aires";
const milisegundosPorDia = 24 * 60 * 60 * 1000;

const elementos = {
  tabButtons: document.querySelectorAll(".tab-button"),
  tabPanels: document.querySelectorAll(".tab-panel"),
  mastoTitle: document.querySelector("#mastoTitle"),
  mastoJoke: document.querySelector("#mastoJoke"),
  follicleCounter: document.querySelector("#follicleCounter"),
  daysElapsed: document.querySelector("#daysElapsed"),
  folliclesLost: document.querySelector("#folliclesLost"),
  facuStatus: document.querySelector("#facuStatus"),
  argentinaTime: document.querySelector("#argentinaTime"),
  countdownBlock: document.querySelector("#countdownBlock"),
  wakeCountdown: document.querySelector("#wakeCountdown")
};

const formateadorArgentina = new Intl.DateTimeFormat("es-AR", {
  timeZone: zonaHorariaArgentina,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23"
});

function iniciarSitio() {
  aplicarConfiguracion();
  configurarPestanas();
  actualizarMasto();
  actualizarFacu();

  setInterval(actualizarMasto, 60 * 1000);
  setInterval(actualizarFacu, 1000);
}

function aplicarConfiguracion() {
  document.documentElement.style.setProperty("--masto-bg", `url("${configuracion.imagenes.masto}")`);
  document.documentElement.style.setProperty("--facu-bg", `url("${configuracion.imagenes.facu}")`);
  elementos.mastoTitle.textContent = configuracion.textos.mastoTitulo;
  elementos.mastoJoke.textContent = configuracion.textos.mastoChiste;
}

function configurarPestanas() {
  elementos.tabButtons.forEach((boton) => {
    boton.addEventListener("click", () => {
      mostrarPestana(boton.dataset.tab);
    });
  });
}

function mostrarPestana(nombrePestana) {
  elementos.tabButtons.forEach((boton) => {
    const estaActiva = boton.dataset.tab === nombrePestana;
    boton.classList.toggle("active", estaActiva);
    boton.setAttribute("aria-selected", String(estaActiva));
  });

  elementos.tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === nombrePestana);
  });
}

function actualizarMasto() {
  const inicio = crearFechaLocalDesdeTexto(configuracion.fechaInicio);
  const hoy = inicioDelDia(new Date());
  const diasTranscurridos = Math.max(0, Math.floor((hoy - inicio) / milisegundosPorDia));
  const foliculosPerdidos = diasTranscurridos * configuracion.perdidaPorDia;
  const foliculosRestantes = Math.max(0, configuracion.foliculosIniciales - foliculosPerdidos);

  elementos.follicleCounter.textContent = formatearNumero(foliculosRestantes);
  elementos.daysElapsed.textContent = formatearNumero(diasTranscurridos);
  elementos.folliclesLost.textContent = formatearNumero(foliculosPerdidos);
}

function actualizarFacu() {
  const ahora = new Date();
  const partesArgentina = obtenerPartesDeArgentina(ahora);
  const hora = partesArgentina.hour;
  const estaDespierto = hora >= 15 || hora < 4;

  elementos.argentinaTime.textContent = `Hora actual en Argentina: ${formatearDosDigitos(partesArgentina.hour)}:${formatearDosDigitos(partesArgentina.minute)}:${formatearDosDigitos(partesArgentina.second)}`;
  elementos.facuStatus.textContent = estaDespierto
    ? configuracion.textos.facuDespierto
    : configuracion.textos.facuDormido;

  elementos.countdownBlock.classList.toggle("hidden", estaDespierto);

  if (!estaDespierto) {
    const despertar = obtenerFechaObjetivoArgentina(partesArgentina, 15, 0, 0);
    const diferencia = Math.max(0, despertar - ahora);
    elementos.wakeCountdown.textContent = formatearDuracion(diferencia);
  }
}

function crearFechaLocalDesdeTexto(textoFecha) {
  const [anio, mes, dia] = textoFecha.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

function inicioDelDia(fecha) {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}

function obtenerPartesDeArgentina(fecha) {
  const partes = {};

  formateadorArgentina.formatToParts(fecha).forEach((parte) => {
    if (parte.type !== "literal") {
      partes[parte.type] = Number(parte.value);
    }
  });

  return partes;
}

function obtenerFechaObjetivoArgentina(partesArgentina, hora, minuto, segundo) {
  const objetivoLocal = Date.UTC(
    partesArgentina.year,
    partesArgentina.month - 1,
    partesArgentina.day,
    hora,
    minuto,
    segundo
  );
  let objetivoUtc = objetivoLocal;

  // Convierte una hora de Argentina a UTC usando Intl, sin depender de la zona local del navegador.
  for (let intento = 0; intento < 3; intento++) {
    const partesConvertidas = obtenerPartesDeArgentina(new Date(objetivoUtc));
    const convertidoLocal = Date.UTC(
      partesConvertidas.year,
      partesConvertidas.month - 1,
      partesConvertidas.day,
      partesConvertidas.hour,
      partesConvertidas.minute,
      partesConvertidas.second
    );
    objetivoUtc -= convertidoLocal - objetivoLocal;
  }

  return new Date(objetivoUtc);
}

function formatearDuracion(milisegundos) {
  const segundosTotales = Math.floor(milisegundos / 1000);
  const horas = Math.floor(segundosTotales / 3600);
  const minutos = Math.floor((segundosTotales % 3600) / 60);
  const segundos = segundosTotales % 60;

  return `${formatearDosDigitos(horas)}:${formatearDosDigitos(minutos)}:${formatearDosDigitos(segundos)}`;
}

function formatearDosDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function formatearNumero(numero) {
  return new Intl.NumberFormat("es-AR").format(numero);
}

iniciarSitio();
