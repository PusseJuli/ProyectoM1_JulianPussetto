# PALETA DE COLORES

### OBJETIVO DE PROYECTO
    - En este proyecto se creará una web para que el usuario elija colores de manera aleatoria a traves de una paleta de colores. La misma puede contener 6, 8 o 9 colores.

### FUNCIONALIDADES:
    - Al hacer click en el boton Aleatorio, la paleta actualizara los colores mostrados.
    - En el selector se puede elegir ver el codigo RGBA o HSL y copiarlos.
    - En el selector de cantidad de colores se puede elgir 6/8/9 colores.

### TECNOLOGIAS UTILIZADAS:
    - CSS ; HTML; JS; Modificacion de DOM, GitHub y GitHub Pages.



### DECISIONES TECNICAS:
Documentación de la decisión técnica:
- Decisión: iniciar ColorLab con una paleta de seis colores.
- Justificación: mostrar una paleta desde el primer momento, sin que el usuario tenga que interactuar con los controles.
. Uso del Join.

Generación de colores HSL

-Se decidió generar los componentes HSL directamente, sin realizar conversiones desde otros modelos de color.
-Se genera el tono de manera independiente, utilizando un rango de 0 a 359 grados para evitar la duplicación del tono correspondiente a 360 grados.
-Se utiliza un ciclo for de dos iteraciones para generar la saturación y la luminosidad, debido a que ambos componentes comparten el mismo rango de valores.
-Se incorporan los símbolos de porcentaje mediante concatenación antes de almacenar los componentes en el array.
-Se utiliza el método .join() para construir una cadena compatible con CSS.
-Ambas funciones generadoras devuelven directamente un string, facilitando su posterior utilización en la manipulación del DOM.

Generación de colores RGBA

-Se decidió generar los cuatro componentes RGBA de manera aleatoria utilizando Math.random().
-Se utiliza un ciclo for de tres iteraciones para generar los componentes Red, Green y Blue, debido a que comparten el mismo rango de valores enteros entre 0 y 255.
-Se utiliza Math.floor() para obtener valores enteros en los componentes RGB.
-Se genera el componente Alpha de manera independiente, debido a que utiliza un rango decimal desde 0 inclusive hasta 1 exclusive.
-Se utiliza un array local para almacenar los cuatro componentes, garantizando que cada ejecución genere un nuevo conjunto de valores.
-Se utiliza el método .join() combinado con la concatenación de strings para construir una cadena compatible con CSS.
-La función devuelve directamente el color en formato RGBA mediante return, facilitando su posterior utilización en la manipulación del DOM.

