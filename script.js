// ====================
// REFERENCIAS AL DOM
// ====================
const selectorColores = document.getElementById("select-cantidad");
const selectorFormato = document.getElementById("select-formato");
const btnGeneracion = document.querySelector(".btn-generar");
const listaColores = document.querySelector(".lista-colores");
// =======================
// FIN REFERENCIAS AL DOM
// =======================



// ====================
// FUNCIONES AUXILIARES
// ====================    


function generarRGBA() {
  const coloresRGBA = [];
  for (let i = 0; i < 3; i++) {
    const numeroAleatorio = Math.floor(Math.random() * 256);
    coloresRGBA.push(numeroAleatorio);
  }

  coloresRGBA.push(Math.random().toFixed(2));

  return "rgba(" + coloresRGBA.join(",") + ")";
}


function generarHSL() {
  const coloresHSL = [];
  coloresHSL.push(Math.floor(Math.random() * 360));
  for (let i = 0; i < 2; i++) {
    const numeroAleatorio = Math.floor(Math.random() * 101);
    coloresHSL.push(numeroAleatorio + "%");
  }
  return "hsl(" + coloresHSL.join(",") + ")";
}
// =========================
// FIN FUNCIONES AUXILIARES
// =========================


// ====================== 
// FUNCIONES PRINCIPALES
// ====================== 
function generarColores() {
  const coloresGenerados = [];
  const cantidadSeleccionada = Number(selectorColores.value);
  const formatoSeleccionado = selectorFormato.value;
  for (let i = 0; i < cantidadSeleccionada; i++) {
    const color = formatoSeleccionado === "HSL" ? generarHSL() : generarRGBA();
    coloresGenerados.push(color);
  }

  return coloresGenerados;
}

function sincronizarTarjetas() {
  let j = document.querySelectorAll(".color-item").length;
  while (j < Number(selectorColores.value)) {
    crearTarjeta();
    j++;
  }

  while (j > Number(selectorColores.value)) {
    const ultimaTarjeta = listaColores.lastElementChild;
    ultimaTarjeta.remove();
    j--;
  }
}

function crearTarjeta() {

  const tarjeta = document.createElement("li");
  const parrafoCodigo = document.createElement("p");
  const botonCopiar = document.createElement("button");
  const botonBloquear = document.createElement("button");
  const contenedorBotones = document.createElement("div");
  const spanFormato = document.createElement("span");
  const spanValores = document.createElement("span");


  tarjeta.classList.add("color-item");
  parrafoCodigo.classList.add("codigo-color");
  botonCopiar.classList.add("btn-copiar");
  botonBloquear.classList.add("btn-bloquear");
  contenedorBotones.classList.add("contenedor-botones");
  spanFormato.classList.add("formato-color");
  spanValores.classList.add("valores-color");

  botonCopiar.setAttribute("aria-label", "Copiar Codigo");
  botonBloquear.setAttribute("aria-label" , "Bloquear Color");


  botonCopiar.textContent = "📋";
  botonBloquear.textContent = "🔓";

  tarjeta.append(parrafoCodigo, contenedorBotones);
  listaColores.appendChild(tarjeta);
  contenedorBotones.append(botonCopiar, botonBloquear);
  parrafoCodigo.append(spanFormato, spanValores);
}

function colorearTarjetas() {
  const coloresGenerados = generarColores();
  const tarjetas = document.querySelectorAll(".color-item");

  coloresGenerados.forEach((color, indice) => {
    
    if (!tarjetas[indice].classList.contains("bloqueada")) {
      tarjetas[indice].style.background = color;
      const codigoColor = tarjetas[indice].querySelector(".codigo-color");

      const partesColor = color.split("(");
      

      const formatoColor = partesColor[0].toUpperCase();
      const valoresColor = "(" + partesColor[1];
      
      const spanValores = codigoColor.querySelector(".valores-color");
      spanValores.textContent = valoresColor;
      const spanFormato = codigoColor.querySelector(".formato-color");
      spanFormato.textContent = formatoColor;
    }
  });
}
// ========================= 
// FIN FUNCIONES PRINCIPALES
// ========================= 


// ===== INICIALIZACIÓN =====
sincronizarTarjetas();
colorearTarjetas();
// ===== FIN INICIALIZACIÓN =====


// ========
// EVENTOS
// ========
btnGeneracion.addEventListener("click", sincronizarTarjetas);
btnGeneracion.addEventListener("click", colorearTarjetas);

listaColores.addEventListener("click", (evento) => {
  

  if (evento.target.classList.contains("btn-copiar")) {
    
    const tarjeta = evento.target.parentElement.parentElement;
    const codigoCopiado = tarjeta.querySelector("p").textContent;
   
    navigator.clipboard.writeText(codigoCopiado);
    evento.target.textContent = "✅";

    setTimeout(() => {
      evento.target.textContent = "📋";
    }, 1000);
  }

  if (evento.target.classList.contains("btn-bloquear")) {
    const tarjeta = evento.target.parentElement.parentElement;

    if (evento.target.textContent === "🔓") {
      evento.target.textContent = "🔒";
      tarjeta.classList.add("bloqueada");
     
    } else {
      evento.target.textContent = "🔓";
      tarjeta.classList.remove("bloqueada");
    }
  }
});
// ============
// FIN EVENTOS
// ============
