/* ============================================
   COLORLAB | BY COLORFLY STUDIO
   ARCHIVO JAVASCRIPT PRINCIPAL
   ============================================ */


/* ============================================
   1. REFERENCIAS AL DOM
   ============================================ */

// Obtiene el selector de cantidad de colores mediante su ID.
const selectorColores = document.getElementById("select-cantidad");

// Obtiene el selector del formato de color mediante su ID.
const selectorFormato = document.getElementById("select-formato");

// Obtiene el botón principal de generación mediante su clase.
const btnGeneracion = document.querySelector(".btn-generar");

// Obtiene la lista UL donde se insertarán las tarjetas de colores.
const listaColores = document.querySelector(".lista-colores");


/* ============================================
   2. FUNCIONES AUXILIARES
   ============================================ */

/* Genera y devuelve un código de color RGBA aleatorio.
   RGBA representa rojo, verde, azul y transparencia. */

function generarRGBA() {

  // Array donde se almacenarán los cuatro componentes del color.
  const coloresRGBA = [];

  // Ejecuta tres iteraciones, una por cada componente RGB.
  for (let i = 0; i < 3; i++) {

    // Math.random() genera un número aleatorio entre 0 y 1, sin incluir el 1.
    // Al multiplicarlo por 256, obtenemos un valor entre 0 y menos de 256.
    // Math.floor() redondea hacia abajo para obtener un entero entre 0 y 255.
    const numeroAleatorio = Math.floor(Math.random() * 256);

    // push() agrega el número generado al final del array.
    coloresRGBA.push(numeroAleatorio);
  }

  // Genera el componente alfa, encargado de definir la transparencia.
  // toFixed(2) devuelve una cadena con dos decimales, entre 0.00 y 1.00.
  coloresRGBA.push(Math.random().toFixed(2));

  // join(",") une los elementos del array separándolos por comas.
  // La concatenación construye una cadena con el formato RGBA.
  // return devuelve el código generado al lugar donde se llamó la función.
  return "rgba(" + coloresRGBA.join(",") + ")";
}


/* Genera y devuelve un código de color HSL aleatorio.
   HSL representa matiz, saturación y luminosidad. */

function generarHSL() {

  // Array donde se almacenarán los tres componentes del color.
  const coloresHSL = [];

  // Genera el matiz del color con un valor entero entre 0 y 359 grados.
  coloresHSL.push(Math.floor(Math.random() * 360));

  // Ejecuta dos iteraciones para generar la saturación y la luminosidad.
  for (let i = 0; i < 2; i++) {

    // Genera un número entero aleatorio entre 0 y 100.
    const numeroAleatorio = Math.floor(Math.random() * 101);

    // Agrega el símbolo de porcentaje y almacena el valor en el array.
    coloresHSL.push(numeroAleatorio + "%");
  }

  // Une los componentes y devuelve el código completo en formato HSL.
  return "hsl(" + coloresHSL.join(",") + ")";
}


/* ============================================
   3. FUNCIONES PRINCIPALES
   ============================================ */

/* Genera un array de colores según la cantidad
   y el formato seleccionados por el usuario. */

function generarColores() {

  // Array que almacenará todos los códigos de colores generados.
  const coloresGenerados = [];

  // Obtiene el valor actual del selector de cantidad.
  // Number() convierte el valor de tipo string a number.
  const cantidadSeleccionada = Number(selectorColores.value);

  // Obtiene el formato seleccionado por el usuario.
  const formatoSeleccionado = selectorFormato.value;

  // Repite la generación según la cantidad seleccionada.
  for (let i = 0; i < cantidadSeleccionada; i++) {

    // Operador ternario:
    // Si el formato seleccionado es HSL, ejecuta generarHSL().
    // En caso contrario, ejecuta generarRGBA().
    const color = formatoSeleccionado === "HSL" ? generarHSL() : generarRGBA();

    // Agrega el código generado al array de colores.
    coloresGenerados.push(color);
  }

  // Devuelve el array completo de colores generados.
  return coloresGenerados;
}


/* Sincroniza la cantidad de tarjetas existentes en el DOM
   con la cantidad seleccionada por el usuario. */

function sincronizarTarjetas() {

  // querySelectorAll() obtiene todas las tarjetas existentes.
  // length devuelve la cantidad de elementos encontrados.
  // Se utiliza let porque el valor de j se modificará durante los ciclos.
  let j = document.querySelectorAll(".color-item").length;

  // Mientras existan menos tarjetas que las seleccionadas,
  // se crearán nuevas tarjetas.
  while (j < Number(selectorColores.value)) {

    // Ejecuta la función encargada de crear una tarjeta.
    crearTarjeta();

    // Incrementa el contador en una unidad.
    j++;
  }

  // Mientras existan más tarjetas que las seleccionadas,
  // se eliminarán las tarjetas sobrantes.
  while (j > Number(selectorColores.value)) {

    // lastElementChild obtiene el último elemento hijo de la lista.
    const ultimaTarjeta = listaColores.lastElementChild;

    // remove() elimina el elemento seleccionado del DOM.
    ultimaTarjeta.remove();

    // Reduce el contador en una unidad.
    j--;
  }
}


/* Crea dinámicamente una tarjeta de color utilizando
   métodos de manipulación del DOM, sin utilizar innerHTML. */

function crearTarjeta() {

  // ===== CREACIÓN DE ELEMENTOS =====

  // Crea el elemento LI que representará la tarjeta.
  const tarjeta = document.createElement("li");

  // Crea el párrafo que contendrá el código del color.
  const parrafoCodigo = document.createElement("p");

  // Crea el botón para copiar el código.
  const botonCopiar = document.createElement("button");

  // Crea el botón para bloquear o desbloquear el color.
  const botonBloquear = document.createElement("button");

  // Crea el contenedor que agrupará ambos botones.
  const contenedorBotones = document.createElement("div");

  // Crea el span que mostrará el nombre del formato.
  const spanFormato = document.createElement("span");

  // Crea el span que mostrará los valores numéricos del color.
  const spanValores = document.createElement("span");


  // ===== ASIGNACIÓN DE CLASES =====

  // classList.add() permite agregar clases CSS a los elementos creados.

  tarjeta.classList.add("color-item");
  parrafoCodigo.classList.add("codigo-color");
  botonCopiar.classList.add("btn-copiar");
  botonBloquear.classList.add("btn-bloquear");
  contenedorBotones.classList.add("contenedor-botones");
  spanFormato.classList.add("formato-color");
  spanValores.classList.add("valores-color");


  // ===== ACCESIBILIDAD =====

  // setAttribute() permite agregar atributos HTML mediante JavaScript.
  // aria-label proporciona un nombre accesible a los botones con iconos.

  botonCopiar.setAttribute("aria-label", "Copiar Codigo");
  botonBloquear.setAttribute("aria-label", "Bloquear Color");


  // ===== CONTENIDO DE LOS BOTONES =====

  // textContent permite establecer el contenido textual de un elemento.

  botonCopiar.textContent = "📋";

  // El candado abierto indica que inicialmente el color está desbloqueado.
  botonBloquear.textContent = "🔓";


  // ===== CONSTRUCCIÓN DE LA ESTRUCTURA HTML =====

  // append() permite insertar uno o varios elementos hijos.
  // Agrega el párrafo y el contenedor de botones dentro de la tarjeta.
  tarjeta.append(parrafoCodigo, contenedorBotones);

  // appendChild() agrega un nodo hijo al final del elemento padre.
  // Inserta la tarjeta dentro de la lista de colores.
  listaColores.appendChild(tarjeta);

  // Inserta ambos botones dentro de su contenedor.
  contenedorBotones.append(botonCopiar, botonBloquear);

  // Inserta los spans del formato y los valores dentro del párrafo.
  parrafoCodigo.append(spanFormato, spanValores);
}


/* Asigna los colores generados a las tarjetas existentes,
   actualizando su fondo y su código, excepto si están bloqueadas. */

function colorearTarjetas() {

  // Ejecuta generarColores() y almacena el array devuelto.
  const coloresGenerados = generarColores();

  // Obtiene todas las tarjetas existentes en el DOM.
  // La consulta se realiza nuevamente porque la cantidad puede cambiar.
  const tarjetas = document.querySelectorAll(".color-item");

  // forEach() recorre cada elemento del array de colores.
  // color representa el código actual.
  // indice representa su posición dentro del array.
  coloresGenerados.forEach((color, indice) => {

    // classList.contains() comprueba si la tarjeta tiene la clase bloqueada.
    // El operador ! niega el resultado de la comprobación.
    // Solo se modifica la tarjeta cuando NO está bloqueada.
    if (!tarjetas[indice].classList.contains("bloqueada")) {

      // Asigna el color generado al fondo de la tarjeta correspondiente.
      tarjetas[indice].style.background = color;

      // Busca el párrafo que contiene el código dentro de la tarjeta.
      const codigoColor = tarjetas[indice].querySelector(".codigo-color");


      // ===== SEPARACIÓN DEL CÓDIGO DE COLOR =====

      // split() divide una cadena utilizando un separador.
      // En este caso, divide el código utilizando el paréntesis de apertura.
      // Ejemplo: "rgba(120,80,200,0.50)"
      // Resultado: ["rgba", "120,80,200,0.50)"]
      const partesColor = color.split("(");

      // Accede a la primera posición del array y convierte el formato
      // a mayúsculas mediante toUpperCase().
      const formatoColor = partesColor[0].toUpperCase();

      // Accede a la segunda posición del array y recupera
      // el paréntesis eliminado por split() mediante concatenación.
      const valoresColor = "(" + partesColor[1];


      // ===== ACTUALIZACIÓN DEL CONTENIDO =====

      // Busca el span destinado a mostrar los valores numéricos.
      const spanValores = codigoColor.querySelector(".valores-color");

      // Actualiza su contenido con los valores del color.
      spanValores.textContent = valoresColor;

      // Busca el span destinado a mostrar el nombre del formato.
      const spanFormato = codigoColor.querySelector(".formato-color");

      // Actualiza su contenido con RGBA o HSL.
      spanFormato.textContent = formatoColor;
    }
  });
}


/* ============================================
   4. INICIALIZACIÓN
   ============================================ */

/* Genera una paleta inicial al ejecutar el script,
   sin necesidad de que el usuario presione el botón. */

// Crea la cantidad de tarjetas correspondiente al valor inicial del selector.
sincronizarTarjetas();

// Genera los colores y los asigna a las tarjetas creadas.
colorearTarjetas();


/* ============================================
   5. EVENTOS
   ============================================ */

/* addEventListener() permite escuchar eventos del usuario
   y ejecutar una función cuando ocurren. */

// Al hacer clic, primero sincroniza la cantidad de tarjetas.
btnGeneracion.addEventListener("click", sincronizarTarjetas);

// Luego genera los colores y actualiza las tarjetas existentes.
btnGeneracion.addEventListener("click", colorearTarjetas);


/* ===== DELEGACIÓN DE EVENTOS ===== */

/* Se utiliza un único evento click sobre la lista de colores,
   en lugar de agregar eventos individuales a cada botón.

   Gracias a la propagación de eventos (bubbling), la lista
   puede detectar los clics realizados sobre sus elementos hijos.

   Esto permite gestionar también los botones de las tarjetas
   que se crean dinámicamente. */

listaColores.addEventListener("click", (evento) => {

  // evento.target representa el elemento sobre el cual se hizo clic.


  /* ===== COPIADO DEL CÓDIGO ===== */

  // Comprueba si el elemento seleccionado tiene la clase btn-copiar.
  if (evento.target.classList.contains("btn-copiar")) {

    // parentElement permite acceder al elemento padre.
    // El primer parentElement accede al contenedor de botones.
    // El segundo parentElement accede a la tarjeta de color.
    const tarjeta = evento.target.parentElement.parentElement;

    // Busca el párrafo de la tarjeta y obtiene su contenido textual.
    const codigoCopiado = tarjeta.querySelector("p").textContent;

    // Solicita escribir el código en el portapapeles.
    navigator.clipboard.writeText(codigoCopiado);

    // Cambia temporalmente el icono como feedback visual.
    // Actualmente no se comprueba si el copiado fue exitoso.
    evento.target.textContent = "✅";
    evento.target.classList.add("copiado");

    // setTimeout() ejecuta una función después de un tiempo determinado.
    // Transcurridos 1000 milisegundos, recupera el icono original.
    setTimeout(() => {
      evento.target.textContent = "📋";
      evento.target.classList.remove("copiado");
    }, 1000);
  }


  /* ===== BLOQUEO Y DESBLOQUEO DE COLORES ===== */

  // Comprueba si el elemento seleccionado tiene la clase btn-bloquear.
  if (evento.target.classList.contains("btn-bloquear")) {

    // Accede a la tarjeta correspondiente al botón seleccionado.
    const tarjeta = evento.target.parentElement.parentElement;

    // Comprueba si el icono actual corresponde a un candado abierto.
    if (evento.target.textContent === "🔓") {

      // Cambia el icono por un candado cerrado.
      evento.target.textContent = "🔒";

      // Agrega la clase bloqueada a la tarjeta.
      // Esta clase modifica su borde mediante CSS e impide
      // que colorearTarjetas() actualice su color.
      tarjeta.classList.add("bloqueada");

    } else {

      // Recupera el icono de candado abierto.
      evento.target.textContent = "🔓";

      // classList.remove() elimina la clase bloqueada.
      // La tarjeta podrá recibir un nuevo color en la próxima generación.
      tarjeta.classList.remove("bloqueada");
    }
  }
});


/* ============================================
   FIN DEL ARCHIVO JAVASCRIPT
   ============================================ */