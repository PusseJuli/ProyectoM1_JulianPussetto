

console.log ("La pagina Funciona");

const controlColores = document.getElementById("select-cantidad");
const controlFormato = document.getElementById ("select-formato");
const btnGeneracion = document.querySelector(".btn-generar");
const listaColores = document.querySelector(".lista-colores");
const cantColorItem = document.querySelectorAll(".color-item");
const textoCodigoColor = document.querySelectorAll (".codigo-color");
const btnCopiar = document.querySelectorAll(".btn-copiar");
const btnBloquear = document.querySelector(".btn-bloquear");

// console.log("cantidad de Listas " + cantColorItem.length);
/* ==========================================================================================================
   ==========================================================================================================
   
    FUNCIONES
    
   ==========================================================================================================
   ==========================================================================================================*/

function generarRGBA(){
    const coloresRGBA = [];
    for (let i = 0; i < 3; i++) {
    const numeroAleatorio = Math.floor(Math.random() * 256);
    coloresRGBA.push(numeroAleatorio);
    }
    coloresRGBA.push(Math.random().toFixed(2));
    
    return ("rgba(" + coloresRGBA.join(",") + ")");
}
    // console.log(generarRGBA());

function generarHSL(){

    const coloresHSL = [];
    coloresHSL.push (Math.floor(Math.random() * 360));
    for ( let i=0; i<2; i ++){
        const numeroAleatorio = Math.floor(Math.random() *101);
        coloresHSL.push(numeroAleatorio + "%"); 
        }
    return ("hsl(" + coloresHSL.join(",") + ")");
}
// console.log(generarHSL());


function generarColores(){
    const codigoColor = [];
    const cantidadSeleccionada = Number(controlColores.value);
    const formatoSeleccionado = controlFormato.value;
    for (let i=0; i<cantidadSeleccionada; i++){
        
        const color = formatoSeleccionado === "HSL" ? generarHSL() : generarRGBA ();
        codigoColor.push(color);
    }
    
    // console.log(codigoColor);
    return codigoColor;
}
generarColores();


function sincronizarTarjetas(){
    let j = document.querySelectorAll(".color-item").length;
    while(j < Number(controlColores.value)){
        crearTarjeta();
        j++;
    }

    while (j > Number(controlColores.value)){

        const ultimaLi = listaColores.lastElementChild;
        ultimaLi.remove();
        j--;
    }
}

    function crearTarjeta(){
        
        const lista = document.createElement("li");
        const parrafo = document.createElement("p");
        const botonCopiar = document.createElement("button");
        const botonBloquear = document.createElement("button");
        const contenedorBotones = document.createElement("div");

        lista.classList.add("color-item");
        parrafo.classList.add("codigo-color");
        botonCopiar.classList.add("btn-copiar");
        botonBloquear.classList.add("btn-bloquear");
        contenedorBotones.classList.add("contenedor-botones");
        
        
        botonCopiar.textContent = "📋";
        parrafo.textContent = "Codigo";
        botonBloquear.textContent = "🔓";

        lista.append(parrafo,contenedorBotones);
        listaColores.appendChild(lista);
        contenedorBotones.append(botonCopiar,botonBloquear);
    }

    function colorearTarjetas(){
        const colorear = generarColores();
        const tarjetas = document.querySelectorAll(".color-item");

        colorear.forEach((color, indice) => {
            // console.log(color, indice);
            
            tarjetas[indice].style.background = color;
             const codigoColor = tarjetas[indice].querySelector(".codigo-color");

        codigoColor.textContent = color;
    });

    }

    
    colorearTarjetas();

    btnGeneracion.addEventListener("click", sincronizarTarjetas);
    btnGeneracion.addEventListener("click" , colorearTarjetas);
    
    listaColores.addEventListener("click" , (evento) => {
        // console.log(evento.target);
        
        if (evento.target.classList.contains("btn-copiar")){
            
            const texto = document.querySelector(".codigo-color").textContent;
            // console.log(texto);
            const tarjeta = evento.target.parentElement.parentElement;
            const textoCopy = tarjeta.querySelector("p").textContent;
            console.log(textoCopy)
            navigator.clipboard.writeText(textoCopy);
        }
    
    });




    //crearTarjeta();
    // sincronizarTarjetas();
    
    // copiarCodigo()
    
    
    
    
    
    
// console.log(contadorPaletas.length);
    
// generarColores();
// sincronizarTarjetas();

/* ==========================================================================================================
   ==========================================================================================================
   
    EVENTOS
    
   ==========================================================================================================
   ==========================================================================================================*/

// 

// console.log(codigoColor.length);










