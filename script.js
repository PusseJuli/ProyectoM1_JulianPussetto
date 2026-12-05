console.log ("La pagina Funciona");

const controlColores = document.getElementById("select-cantidad");
const controlFormato = document.getElementById ("select-formato");
const btnGeneracion = document.querySelector(".btn-generar");

const cantColores = document.querySelector(".lista-colores");

// console.log (cantColores.children.length);

btnGeneracion.addEventListener("click" , function(){

    // console.log("Evento Click ok");
    // console.log(controlFormato.value);
    // console.log(controlColores.value);
    const cantidadSeleccionada = Number(controlColores.value); 
    const formatoSeleccionado = controlFormato.value;
        console.log(cantidadSeleccionada);
    console.log(formatoSeleccionado);


});

