# ColorLab | by Colorfly Studio

**Proyecto Integrador – Módulo 1 | Full Stack + IA – Henry**

**Demo:** [Abrir ColorLab](https://pussejuli.github.io/ProyectoM1_JulianPussetto/)

---

## Índice
- [Descripción](#descripción)
- [Funcionalidades](#funcionalidades)
- [Demostraciones de funcionamiento](#demostraciones-de-funcionamiento)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo utilizar ColorLab](#cómo-utilizar-colorlab)
- [Cómo ejecutar ColorLab localmente](#cómo-ejecutar-colorlab-localmente)
- [Despliegue](#despliegue)
- [Decisiones técnicas](#decisiones-técnicas)
- [Accesibilidad](#accesibilidad)
- [Uso de inteligencia artificial](#uso-de-inteligencia-artificial)
- [Mejoras futuras](#mejoras-futuras)
- [Autor](#autor)

## Descripción

ColorLab es una aplicación web estática e interactiva que permite generar paletas de colores aleatorias con un solo clic.

El proyecto responde a las necesidades de Colorfly Studio, una agencia de branding ficticia que busca optimizar su flujo creativo mediante una herramienta sencilla e intuitiva para generar propuestas visuales.

La aplicación fue desarrollada utilizando HTML, CSS y JavaScript puro, sin frameworks ni dependencias externas de programación. La interfaz se adapta a computadoras, tablets y celulares.

[Regresar a Índice](#índice)

---

## Funcionalidades

- Generación aleatoria de paletas de colores.
- Selección de paletas de 6, 8 o 9 colores.
- Generación de colores en formato RGBA o HSL.
- Visualización del código correspondiente a cada color.
- Creación y eliminación dinámica de tarjetas.
- Copiado de códigos al portapapeles.
- Feedback visual temporal al accionar el botón de copiado.
- Bloqueo y desbloqueo individual de colores.
- Indicador visual de tarjetas bloqueadas mediante elevación y cambio de fondo del botón de bloqueo.
- Diseño responsive para tablets y celulares.
- Transiciones suaves de colores y microinteracciones en los botones.
- Animación del título al pasar el cursor.
- Conservación de colores bloqueados durante la generación de nuevas paletas, mientras sus tarjetas permanezcan en la interfaz.

[Regresar a Índice](#índice)

---

## Demostraciones de funcionamiento

Se incorporaron tres videos del flujo de la aplicación: escritorio (PC), tablet y celular. Las evidencias se encuentran en la carpeta [docs/capturas-app/](./docs/capturas-app/).

[Regresar a Índice](#índice)

---

## Tecnologías

- **HTML5:** estructura y semántica de la aplicación.
- **CSS3:** diseño visual, Flexbox, Media Queries, transiciones y animaciones.
- **JavaScript Vanilla:** lógica, funciones, arrays, estructuras de control y eventos.
- **DOM:** creación, modificación y eliminación dinámica de elementos HTML.
- **Clipboard API:** copiado de códigos de color al portapapeles.
- **Git:** control de versiones durante el desarrollo.
- **GitHub:** alojamiento del repositorio.
- **GitHub Pages:** publicación de la aplicación web estática.

[Regresar a Índice](#índice)

---

## Estructura del proyecto

```text
ProyectoM1_JulianPussetto/
│
├── docs/
│   ├── capturas-app/    # Tres videos: PC, tablet y celular
│   └── capturas-ia/     # Evidencias de consultas y respuestas de IA
├── index.html
├── README.md
├── script.js
└── styles.css
```

[Regresar a Índice](#índice)

---


### Organización de archivos

- **index.html:** estructura semántica de la aplicación.
- **styles.css:** estilos, diseño visual y distribución de los elementos.
- **script.js:** lógica de programación, generación de colores, manipulación del DOM y manejo de eventos.
- **README.md:** documentación general del proyecto.
- **docs/capturas-ia/:** evidencias de las consultas y respuestas obtenidas mediante IA.
- **docs/capturas-app/:** videos del funcionamiento de la aplicación en PC, tablet y celular.

[Regresar a Índice](#índice)

---

## Cómo utilizar ColorLab

1. Seleccionar la cantidad de colores deseada: 6, 8 o 9.
2. Seleccionar el formato de color: RGBA o HSL.
3. Presionar el botón de generación para crear una nueva paleta.
4. Utilizar el botón de copiado (📋) para copiar el código de un color al portapapeles.
5. Utilizar el candado abierto (🔓) para bloquear un color y conservarlo durante la generación de una nueva paleta.
6. Presionar nuevamente el candado cerrado (🔒) para desbloquear el color.

Las tarjetas bloqueadas se identifican mediante una elevación de 8 px, un fondo oscuro en el botón de bloqueo y un candado cerrado.

Al presionar el botón de copiado, el icono cambia temporalmente a una marca de verificación como feedback visual de la acción, acompañado de un fondo verde suave y un aumento temporal del tamaño del botón.

[Regresar a Índice](#índice)

---

## Cómo ejecutar ColorLab localmente

### Requisitos

- Un navegador web actualizado.
- Git (para clonar el repositorio).
- Visual Studio Code (opcional).

### Pasos

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/PusseJuli/ProyectoM1_JulianPussetto
   ```

2. Abrir la carpeta del proyecto en Visual Studio Code.

3. Ejecutar el archivo `index.html` directamente desde el navegador o utilizar la extensión Live Server de Visual Studio Code.

Se recomienda utilizar Live Server para trabajar en un entorno de desarrollo local y facilitar el funcionamiento de la Clipboard API.

La aplicación no requiere instalación de dependencias, frameworks, bases de datos ni configuración adicional.

[Regresar a Índice](#índice)

---



## Despliegue

ColorLab está publicado mediante GitHub Pages.

**Demo:** [Acceder a ColorLab](https://pussejuli.github.io/ProyectoM1_JulianPussetto/)

### Pasos para realizar el despliegue

1. Ingresar al repositorio del proyecto en GitHub.
2. Acceder a Settings.
3. Seleccionar la sección Pages.
4. En Source, seleccionar Deploy from a branch.
5. Seleccionar la rama main.
6. Seleccionar la carpeta / (root).
7. Guardar los cambios.

Una vez finalizado el despliegue, GitHub Pages proporcionará una URL pública para acceder a la aplicación.

No se requiere ningún proceso de compilación, ya que el navegador interpreta directamente los archivos HTML, CSS y JavaScript.

[Regresar a Índice](#índice)

---
## Decisiones técnicas

### 1. Separación de responsabilidades

Se decidió dividir el proyecto en tres archivos principales:

- HTML: estructura y contenido de la aplicación.
- CSS: presentación, estilos y distribución visual.
- JavaScript: lógica, comportamiento e interactividad.

Esta separación facilita la lectura, el mantenimiento y la modificación del código.

### 2. Generación de colores aleatorios

Se desarrollaron dos funciones auxiliares independientes:

-  `generarRGBA()`: genera tres valores enteros entre 0 y 255,
  correspondientes al rojo, verde y azul, y un valor de
  transparencia entre 0 y 1 con dos decimales.

-  `generarHSL()`: genera un tono entre 0 y 359 grados,
  una saturación entre 0 y 100 % y una luminosidad
  entre 0 y 100 %.

Para generar los valores aleatorios se utilizaron los métodos
`Math.random()` y `Math.floor()`.

Los valores se almacenan en arrays y posteriormente se
convierten en cadenas de texto mediante el método `join()`.

Se decidió trabajar con funciones independientes para evitar
la repetición de código y separar la lógica de cada formato.

### 3. Generación del array de colores

La función `generarColores()` obtiene la cantidad y el formato
seleccionados por el usuario.

Se utiliza un ciclo `for` para generar la cantidad necesaria
de colores y un operador ternario para determinar qué función
auxiliar debe ejecutarse según el formato seleccionado.

Cada color generado se incorpora a un array mediante `push()`.

Esta función devuelve únicamente los colores generados,
sin modificar directamente el DOM.

### 4. Creación dinámica de tarjetas

Inicialmente, las tarjetas de colores estaban definidas
directamente en el archivo HTML.

Durante el desarrollo se decidió centralizar su creación
en la función `crearTarjeta()`, eliminando las tarjetas
estáticas del HTML.

Para construir cada tarjeta se utilizaron:

-  `createElement()`: creación de elementos HTML.
-  `classList.add()`: asignación de clases CSS.
-  `append()` y `appendChild()`: incorporación de elementos al DOM.
-  `textContent`: asignación de contenido textual.
-  `setAttribute()`: incorporación de atributos de accesibilidad.

Se decidió no utilizar `innerHTML`, priorizando la creación
y manipulación directa de elementos mediante los métodos
del DOM estudiados durante el módulo.

Esta implementación evita duplicar estructuras HTML y permite
mantener todas las tarjetas bajo una misma estructura.

### 5. Sincronización de tarjetas

La función `sincronizarTarjetas()` compara la cantidad de
tarjetas existentes con la cantidad seleccionada por el usuario.

Se utilizan dos ciclos `while`:

-  El primero crea tarjetas cuando la cantidad actual es menor
  que la cantidad seleccionada.
-  El segundo elimina las últimas tarjetas cuando la cantidad
  actual es mayor que la cantidad seleccionada.

Se decidió conservar las tarjetas existentes en lugar de
eliminar y reconstruir toda la paleta en cada generación.

Esto permite mantener el estado de bloqueo de las tarjetas
que permanecen en la interfaz.

### 6. Asignación de colores y actualización visual

La función `colorearTarjetas()` obtiene el array de colores
generados y las tarjetas existentes mediante `querySelectorAll()`.

Se utiliza `forEach()` para recorrer los colores y relacionar
cada uno con su tarjeta mediante el índice correspondiente.

El color de fondo se asigna dinámicamente desde JavaScript,
ya que su valor se determina durante la ejecución.

Antes de modificar una tarjeta, se comprueba si contiene
la clase `bloqueada`, evitando modificar los colores que
el usuario desea conservar.

### 7. Visualización de los códigos de color

Para mejorar la legibilidad de los códigos, se decidió
separar visualmente el nombre del formato de sus valores.

Mediante el método `split()` se divide el código generado
en dos partes.

Posteriormente, se utiliza `toUpperCase()` para mostrar
el nombre del formato en mayúsculas.

Ambas partes se muestran en elementos `span` independientes,
permitiendo aplicar estilos específicos desde CSS.

Esta decisión surgió al detectar problemas de distribución
y legibilidad de los códigos dentro de las tarjetas.

### 8. Delegación de eventos

Se decidió utilizar la delegación de eventos para gestionar
las acciones de copiado y bloqueo.

En lugar de asignar un evento individual a cada botón,
se incorpora un único evento `click` al contenedor
principal de las tarjetas.

Mediante `evento.target` y `classList.contains()` se
identifica qué botón originó el evento.

Se utiliza `parentElement` para acceder a la tarjeta
correspondiente.

Esta implementación permite gestionar tanto las tarjetas
existentes como las creadas dinámicamente, sin necesidad
de registrar nuevos eventos para cada botón.

### 9. Copiado al portapapeles y feedback visual

Se utiliza `navigator.clipboard.writeText()` para copiar
el código del color seleccionado al portapapeles.

Como respuesta visual a la interacción, el icono de
copiado cambia temporalmente a una marca de verificación.

Mediante `setTimeout()` se restaura el icono original
después de un segundo.

Se eligió este mecanismo por su simplicidad y porque
permite ofrecer feedback sin incorporar elementos
adicionales a la interfaz. Se complementó con la clase `copiado`,
que modifica temporalmente el fondo y la escala del botón.

Actualmente, el indicador visual responde a la acción
del usuario, pero no verifica de manera asíncrona
el resultado de la operación de copiado.

### 10. Bloqueo y desbloqueo de colores

El estado de bloqueo se representa mediante la clase
`bloqueada`, asignada individualmente a cada tarjeta.

Se utilizan los métodos:

-  `classList.add()`: bloquear una tarjeta.
-  `classList.remove()`: desbloquear una tarjeta.
-  `classList.contains()`: comprobar su estado.

Además, se modifica el icono del candado, se oscurece el fondo
del botón de bloqueo y se eleva la tarjeta mediante
`transform: translateY(-8px)`. Se descartó el borde rojo porque
podía confundirse con el propio color generado.

Se eligió trabajar con clases CSS porque permiten
representar el estado de cada tarjeta y modificar
su apariencia sin incorporar estructuras de datos
adicionales.

### 11. Organización del código JavaScript

Durante la etapa de refactorización se decidió organizar
el archivo JavaScript en cinco bloques:

1. Referencias al DOM.
2. Funciones auxiliares.
3. Funciones principales.
4. Inicialización.
5. Eventos.

También se eliminaron variables sin utilizar, comentarios
de prueba y llamadas innecesarias.

Se revisaron los nombres de variables y funciones,
priorizando nombres descriptivos en español y utilizando
la convención camelCase.

El objetivo fue mejorar la legibilidad y facilitar
el mantenimiento del código.

### 12. Control de versiones

Se utilizó Git durante las distintas etapas del desarrollo,
registrando los avances mediante commits descriptivos.

Se realizaron commits al completar funcionalidades,
incorporar mejoras visuales y reorganizar el código.

Esta metodología permite conservar un historial del
proceso de desarrollo e identificar los cambios
realizados en cada etapa.

### 13. Rediseño de la interfaz visual

Se utilizaron fondos neutros, bordes redondeados, sombras suaves y
una jerarquía visual consistente para destacar las paletas de colores.
Se utilizaron las tipografías Montserrat e Inter y se incorporó un
enlace al perfil de GitHub del autor en el footer.

### 14. Animaciones y microinteracciones

Se incorporaron transiciones mediante `transition` y funciones de
aceleración como `ease` para suavizar los cambios de color y los
estados de los botones. Se utilizaron `transform`, `scale()` y
`translateY()` para representar cambios visuales sin modificar
la distribución de los demás elementos.

El título cuenta con una animación mediante `@keyframes` y `:hover`.
Se priorizaron efectos discretos para no quitar protagonismo a los colores.

### 15. Diseño responsive

Se utilizaron dos Media Queries: `max-width: 768px` para tablets y
`max-width: 480px` para celulares.

- En tablets se redujo la separación de los controles y se permitió
  su distribución en varias filas mediante `flex-wrap`.
- En celulares se adaptaron el encabezado y los controles mediante
  `flex-direction: column`, y el separador pasó a ser horizontal.
- Las tarjetas se distribuyen en varias filas mediante `flex-wrap`,
  con un ancho mínimo de 140 px en tablets y 100 px en celulares.
- Se corrigió el desbordamiento horizontal de los controles al reducir
  el ancho de la ventana.

Se ubicó la Media Query de 768 px antes de la de 480 px para respetar
la cascada de CSS y permitir que los estilos de celulares sobrescriban
los de tablets cuando ambas condiciones se cumplen.

La adaptación se realizó mediante CSS, sin modificar la lógica de
JavaScript. Se utilizó el modo de dispositivos del navegador y el
redimensionamiento manual de la ventana para revisar el diseño.

[Regresar a Índice](#índice)

---

## Accesibilidad

Durante el desarrollo se incorporaron diferentes medidas
para mejorar la accesibilidad y la experiencia del usuario:

- Utilización de etiquetas HTML semánticas.
- Asociación de etiquetas descriptivas a los selectores.
- Incorporación de atributos `aria-label` en los botones
  representados mediante iconos.
- Utilización de elementos `button` nativos para permitir
  la interacción mediante teclado.
- Uso de fondos neutros para facilitar la lectura de los
  códigos, independientemente del color generado.
- Separación visual del formato y los valores de cada código.
- Identificación de tarjetas bloqueadas mediante un cambio
  de icono, fondo del botón y elevación de la tarjeta.
- Adaptación de la distribución y legibilidad a diferentes tamaños de pantalla.
- Feedback visual temporal al accionar el botón de copiado.

Estas decisiones buscan mejorar la legibilidad, facilitar
la interacción y proporcionar información visual sobre
las acciones realizadas por el usuario.

[Regresar a Índice](#índice)

---

## Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizó ChatGPT
como herramienta de asistencia y tutoría para el aprendizaje
de programación.

Se estableció una metodología de trabajo orientada a la
comprensión de los conceptos, priorizando el razonamiento
y la implementación progresiva por parte del estudiante.

### Metodología de trabajo

- Comprender el problema antes de comenzar a programar.
- Analizar posibles soluciones y alternativas.
- Estudiar los conceptos necesarios para cada implementación.
- Resolver ejercicios prácticos independientes del proyecto.
- Intentar desarrollar las soluciones de manera autónoma.
- Solicitar pistas y explicaciones ante dificultades.
- Analizar ejemplos de código cuando fue necesario.
- Revisar, probar y corregir las implementaciones.
- Documentar las decisiones técnicas y los aprendizajes.

### Participación de la IA

La inteligencia artificial se utilizó principalmente para:

- Explicar conceptos de JavaScript y manipulación del DOM.
- Orientar el desarrollo de la lógica de programación.
- Identificar y analizar errores.
- Proponer alternativas de implementación.
- Revisar la estructura y legibilidad del código.
- Resolver consultas relacionadas con HTML y CSS.
- Comprender transiciones, transformaciones, Flexbox y Media Queries.
- Identificar problemas de cascada y desbordamiento horizontal.
- Mejorar la accesibilidad y la interfaz visual.
- Sugerir mensajes descriptivos para los commits.
- Asistir en la elaboración de la documentación.

La IA también proporcionó fragmentos de código en
situaciones donde fue necesario solicitar una explicación
más concreta para comprender una implementación.

Las decisiones finales, la integración del código y las
pruebas funcionales fueron realizadas por el estudiante
con asistencia de la inteligencia artificial.

El objetivo principal fue utilizar la IA como herramienta
de aprendizaje, evitando limitar su participación a la
generación automática de soluciones.

Las capturas de las evidencias del proceso se encuentran en:

[Documentación del uso de IA](./docs/capturas-ia/)

[Regresar a Índice](#índice)

---
## Mejoras futuras

Durante el desarrollo se identificaron posibles mejoras
para futuras versiones de ColorLab:

- Implementar el almacenamiento de paletas mediante
  `localStorage`.
- Incorporar un historial de paletas guardadas.
- Agregar nuevos formatos de color, como HEX.
- Mejorar la gestión de colores bloqueados al modificar
  la cantidad de tarjetas.
- Implementar la conversión de formato sin modificar
  los colores bloqueados.
- Verificar el resultado de la operación de copiado
  antes de mostrar el feedback visual.
- Ampliar las medidas de accesibilidad.

Se decidió priorizar los requisitos obligatorios del
Proyecto Integrador y consolidar los conocimientos
adquiridos durante el Módulo 1 antes de incorporar
nuevas funcionalidades.

[Regresar a Índice](#índice)

---

## Autor

**Julián Pusetto**

Estudiante de Full Stack + IA – Henry.

Proyecto Integrador del Módulo 1.

Desarrollado en diciembre de 2026.

[Perfil de GitHub](https://github.com/PusseJuli)

[Regresar a Índice](#índice)

---
