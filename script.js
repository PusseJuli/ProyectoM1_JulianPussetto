console.log ("La pagina Funciona");

const controlColores = document.getElementById("select-cantidad");
const controlFormato = document.getElementById ("select-formato");
const btnGeneracion = document.querySelector(".btn-generar");
const cantColores = document.querySelector(".lista-colores");
 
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
    coloresRGBA.push(Math.random());
    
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
    console.log(codigoColor);
    return codigoColor;
}
generarColores();

    // console.log(generarColores());


/* ==========================================================================================================
   ==========================================================================================================
   
    EVENTOS
    
   ==========================================================================================================
   ==========================================================================================================*/

btnGeneracion.addEventListener("click", generarColores);










