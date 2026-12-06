console.log ("La pagina Funciona");

const controlColores = document.getElementById("select-cantidad");
const controlFormato = document.getElementById ("select-formato");
const btnGeneracion = document.querySelector(".btn-generar");
const cantColores = document.querySelector(".lista-colores");



function generarRGBA(){

    const coloresRGBA = [];
    for (let i = 0; i < 3; i++) {
    const numeroAleatorio = Math.floor(Math.random() * 256);
    coloresRGBA.push(numeroAleatorio);
    
}
coloresRGBA.push(Math.random());
console.log(coloresRGBA);
return coloresRGBA;
}

function generarRGBA(){

    const coloresRGBA = [];
    for (let i = 0; i < 3; i++) {
    const numeroAleatorio = Math.floor(Math.random() * 256);
    coloresRGBA.push(numeroAleatorio);
    
}
coloresRGBA.push(Math.random());
return coloresRGBA;
}
const color = generarRGBA();
document.body.style.background = "rgba(" + color.join(",") + ")";








// console.log (cantColores.children.length);

// btnGeneracion.addEventListener("click" , function(){

//     // console.log("Evento Click ok");
//     // console.log(controlFormato.value);
//     // console.log(controlColores.value);
//     const cantidadSeleccionada = Number(controlColores.value); 
//     const formatoSeleccionado = controlFormato.value;

//     const colores = [];

//     for (let i=0; i< )
    

    
    
    
    
    
    // console.log(cantidadSeleccionada);
        // console.log(formatoSeleccionado);
    // const red = Math.floor(Math.random()*256);
    // const green = Math.floor(Math.random()*256);
    // const blue = Math.floor(Math.random()*256);
    // const alpha = Math.random();
    // console.table({ red, green, blue, alpha });

// });

