# Lucas Angelucci · notas de diseño

Sitio de Lucas Angelucci: pianista, compositor, arreglador y docente, de Junín y radicado en Buenos Aires. La versión 1 se armó el 21/12/2026 con lo que publica en sus redes. La versión 2, del mismo día, trae los filetes nuevos, el inicio reordenado, los arreglos para el celular y la segunda ronda de la botonera.

## Cómo verlo

- En desarrollo: `npm run dev` dentro de la carpeta, o `lucas-angelucci` en `webs/.claude/launch.json` (puerto 5410).
- Como queda publicado: `npm run build` y después `lucas-angelucci-publicado` (puerto 4410, en `/LucasAngelucci/`).
- Se publica en `sergiomartellotti.github.io/LucasAngelucci/` con GitHub Actions al subir a `main`. La primera vez: Settings > Pages > Source: «GitHub Actions».

## De dónde sale la estética

- **La tapa de una partitura de tango** de los años 20: el retrato enmarcado, el nombre en letra grande y una línea de oficios arriba («Pianista · Compositor · Docente», como dice su Linktree).
- **Lo que eligió Sergio en la primera ronda** quedó como diseño de entrada: los colores Conventillo (cal, verde y rojo de fileteado, como una puerta de La Boca), el marco fileteado en el retrato de la portada, las guardas entre secciones, la letra Piazzolla, la letra capital en la biografía y el firulete en los enlaces.
- **La foto de la portada** es él delante de un portón antiguo con tachas: ya tiene algo de casona porteña, así que no hizo falta más decorado.
- Distinto de los otros sitios de `webs/`: Esteban usa verde y Playfair con retrato a pantalla completa; Matías, ocre y carrusel con menú abajo; Amalia, portada en dos mitades y bordó; Mariana, fanzine negro y rojo; Claudia, acuarela. Acá: portada clara, retrato con marco fileteado y la letra Piazzolla.

## Los filetes

Se estudió el fileteado porteño antes de redibujar los adornos:

- es.wikipedia, «Fileteado»: los rasgos que enumera Norberto Cirio en «Filete porteño» de Alfredo Genovese (estilización, colores vivos, sombras y claroscuro, simetría casi obsesiva, cada composición encerrada en un marco, el espacio cargado) y los maestros (Venturo, Untroib, Arce, Genovese).
- Wikimedia Commons: «Fileteado detalle.jpg», «Fileteado frases.jpg» (carteles de fondo claro con volutas verdes y rojas, que calzan con la paleta Conventillo) y «Fileteado Gardel Abasto Untroib.jpg» (León Untroib; foto de Roberto Fiadone, GFDL): marco con las esquinas mordidas, una bolita roja en la esquina, hojas de acanto y perlas.

De ahí salen las piezas de `src/componentes/Filete.jsx`:

- **Guarda:** una piedra facetada al centro (rombo con una cara iluminada y otra en sombra) y dos volutas por lado. La de arriba echa tres hojas de acanto hechas de «dedos»; tres perlas siguen al dedo largo y un filete fino se pierde en la línea.
- **Esquinero:** la esquina mordida con una bolita, una voluta con dos dedos a lo largo de cada borde, un rulito y una piedra en la esquina de la línea interior roja.
- **Remate:** el corazón de la guarda, para cerrar textos largos.
- **Luces:** cada hoja lleva una luz pintada encima, como en el filete de verdad.

Los trazos son pinceladas, no líneas de grosor parejo. `src/componentes/pincel.js` toma una curva o una espiral y le da un grosor que crece y se afina, como el pincel de pelo largo de los fileteadores. Los colores son variables CSS (`--f-hoja`, `--f-piedra`, `--f-fino`…), así cada paleta y cada lugar (el pie oscuro, por ejemplo) los cambia. Siguen siendo adornos abstractos, sin dibujos de instrumentos ni objetos.

## Páginas

Rutas con `#/` (`src/ruta.js`).

| Página | Qué tiene |
| --- | --- |
| Inicio | Portada; la suite «Un día en la vida» (movimientos y video con la acuarela); banda oscura de Atípico Dúo con «Flor de Fernet»; grupos; cuatro discos en tarjetas; clases (la frase de cómo son, la foto y una reseña). Sin contacto al final: está el botón de la cabecera |
| Biografía | Texto largo, retrato en blanco y negro, acuarela, formación y arreglos para otros. La foto «Con colegas» se sacó (24/12/2026); `taller-composicion.webp` sigue en `public/img/` pero ya no se usa |
| Atípico Dúo | Página propia, porque el dúo es lo más importante para él: texto, integrantes, una foto, Flor de Fernet, espectáculos, fechas en filas (fecha, qué, dónde), el EP y seis videos (tres en el celular) |
| Proyectos | Umbrales Quinteto, Línea H, Yaguii & Luquii, Alexandra Vega, música de cámara, Panambí, Gramonautas (video, foto o tapa a media página), música para teatro en banda gris oscura y acompañamiento |
| Composición | La suite con sus tres movimientos al lado de su video (ya no la tapa sola), otras composiciones, arreglos y el Taller de Composición |
| Discos | Nueve discos y grabaciones, de 2026 a 2013. Las dos sin tapa llevan una tapa tipográfica |
| Videos | 32 videos con filtros (Atípico Dúo, obra propia, tango al piano, folklore, académico, rock y otras). `?v=CÓDIGO` pone uno arriba |
| Clases | Como en el rediseño: para quien empieza y para quien ya toca, temas y estilos con la foto, reseñas de Tusclases y escuelas, danza y canto |
| Contacto | Formulario que arma el correo (el sitio no tiene servidor) y «Correo y redes», una fila por red. `?motivo=duo` o `?motivo=clases` elige el motivo |

- **El inicio en el celular** es más corto: el nombre va primero y la foto queda cuadrada, encuadrada más abajo para que se vea el torso. Hay tres grupos (la tarjeta de teatro se esconde) y cuatro tapas en dos filas.
- **Encuadre:** las tarjetas usan `subgrid`, así rótulos, títulos, textos y enlaces quedan a la misma altura en cada fila aunque un rótulo ocupe dos líneas. Va en grupos, espectáculos, videos, obras de teatro, reseñas y tapas.

## Paleta y tipografías

Conventillo, la paleta de entrada:

| Color | Uso |
| --- | --- |
| Cal `#f7f4ec` | fondo |
| Verde claro `#e3ebe2` | tarjetas, reseñas, contacto |
| Tinta `#182622` | texto |
| Suave `#4a5a54` | texto secundario |
| Rojo `#c0392b` | acento: botones, rótulo de oficios, piedras, perlas y línea interior de los marcos |
| Verde `#2f6b4f` | hojas y volutas, marcos finos |
| Verde oscuro `#1f3d33` | banda del dúo y pie |

Papel (crema y bermellón, la de la versión 1) y Farol (azul noche y ámbar) siguen en la botonera.

- **Piazzolla** (`@fontsource-variable/piazzolla`, con tamaño óptico) en títulos y texto. Es de Huerta Tipográfica, Argentina, y se llama así por Astor: el guiño tanguero está en la letra misma.
- **Josefin Sans** (`@fontsource-variable/josefin-sans`) en rótulos, menú y botones: mayúsculas espaciadas de los años 20.

- **Tomado del rediseño (rama `rediseno`, 24/12/2026):** la cabecera (nombre con un anillo rojo, páginas al medio y el botón rojo «Escribile a Lucas»; debajo de 1180 px, botón «Menú» que abre una hoja), el pie (nombre y lema, páginas en dos columnas, redes y correo, línea de créditos; sin el llamado con foto), el orden del inicio, las tarjetas de discos, los textos de clases, las fechas en filas, los medios grandes de Proyectos y la banda gris del teatro. Todo con las letras, los colores y los filetes de esta versión.
- **Enlaces alineados:** en Discos los enlaces van al pie de cada disco, y en el teatro las obras usan `subgrid`, así quedan a la misma altura en toda la fila.

## La botonera de detalles tangueros

Botón «Detalles tangueros», abajo a la derecha. En el celular es un botón redondo y el panel sube desde abajo. Los datos están en `src/detalles.js` (grupos, `inicial` y `MOSTRAR_BOTONERA`) y el panel en `src/componentes/Botonera.jsx`.

- Cada opción es un `data-*` en `<html>`; los estilos están al final de `styles.css`.
- La elección se guarda en el navegador de quien prueba (`la-detalles-2`; la clave cambió para que lo probado en la primera ronda no se mezcle).
- **Probar todo lo nuevo** prende la segunda ronda de una vez. **Volver a lo elegido** deja todo como en `inicial`.
- **Ver dónde** lleva a la página del detalle y lo marca un momento.
- **Copiar elección** copia las dos rondas.
- Dice «Nuevo» hasta que se abre por primera vez.

**Segunda ronda** (todo apagado de entrada; arriba en el panel):

| Detalle | Qué hace |
| --- | --- |
| Cinta en la portada | Los oficios en una cinta roja con puntas de cola de golondrina y dos filetes |
| Capital fileteada | La inicial de la biografía en una tablita con doble filete y sombra de letrista |
| Remate al final de los textos | El corazón de la guarda cierra la biografía y el texto del dúo |
| Pie fileteado | El pie enmarcado como una tabla de carro: doble filete claro, esquineros y piedras rojas |
| Tercer color del filete | Ninguno · Amarillo · Celeste, para las luces de las hojas y los filetes finos |
| Filetes que se pintan | Cada guarda se abre desde la piedra al aparecer en pantalla (quieta si se pide menos movimiento) |
| Botones de letrista | Un filete fino por dentro de cada botón |
| Rombos | Un rombo rojo delante de los rótulos y debajo de la página actual del menú |
| Pared a la cal | Un grano muy suave en el fondo, como una pared encalada |

**Primera ronda** (ya elegida por Sergio; plegada al final del panel):

| Detalle | Elegido | Otras opciones |
| --- | --- | --- |
| Colores | Conventillo | Papel · Farol |
| Filetes en las fotos | Portada | No · Todas |
| Guardas entre secciones | Sí | Línea sola |
| Nombre en cartel | No | El nombre dentro de un cartel de doble filete |
| Compás de 2×4 | No | Un 2/4 chiquito delante de cada título |
| Fuelle de bandoneón | No | Tira con pliegues bajo el menú y sobre el pie |
| Letra de los títulos | Piazzolla | Marquesina (Josefin en mayúsculas) |
| Letra capital | Sí | No |
| Tono de las fotos | Color | Sepia · Blanco y negro |
| Firulete en los enlaces | Sí: en los enlaces con flecha, un filete que se pinta y termina en rulo; en los del texto, ondulado | No |
| Textos con lunfardo | No | Botones y títulos en lunfardo; los textos están en `src/datos/textos.js` |

Para fijar el diseño sin botonera: elegir los valores en `inicial` y poner `MOSTRAR_BOTONERA = false`.

## Qué se probó y se descartó

- Fondo oscuro en la portada: lo usan Matías y Mariana. Quedó como paleta «Farol» en la botonera.
- Bordó como acento: es el de Amalia.
- Una letra Didone tipo afiche (Bodoni, Playfair): la usa Esteban.
- Citas de letras de tango: no se pueden reproducir. «Flor de Fernet» se nombra pero no se cita.
- Los filetes de la versión 1, de línea fina: Sergio pidió mejorarlos. Se rehicieron como pinceladas, siguiendo la gramática de los maestros.
- Un primer esquinero con los dedos sueltos y tallos cruzados en la esquina: se veía amontonado. Ahora los dedos nacen del borde de la voluta.
- «Lo último» como sección aparte, después de la portada: quedaban dos bloques del dúo seguidos. El video pasó a la banda del dúo.
- Clases y contacto juntos al final, cada uno con su botón para escribir: había dos llamados iguales. Ahora clases lleva a su página y hay un solo contacto.
- La capital fileteada con una voluta dibujada detrás: alinear el dibujo con la letra depende de las medidas de la fuente. Quedó la tablita con doble filete, que sale toda de CSS.
- En el pie fileteado, la línea interior rosa: se veía pastel. Quedó el doble filete claro, con piedras rojas.

## De dónde salen las fotos

Todas de sus redes; **falta el permiso y el crédito de los fotógrafos**.

| Archivo | Origen | Autor |
| --- | --- | --- |
| `retrato-puerta.webp`, `retrato-puerta-ancho.webp` | foto de perfil de su Linktree | sin dato |
| `retrato-piano.webp` | imagen de «Clases de Piano» en su Linktree (600 px; conviene pedirla en alta) | sin dato |
| `acuarela-piano.webp` | imagen de YouTube en su Linktree; es la tapa de «Un día en la vida» | sin dato (¿Eduardo Sobico?) |
| `acuarela-taller.webp` | carrusel «2026 en números» de Instagram (1/12/2026) | probablemente Eduardo Sobico (@eduardosobico), a quien acredita en el posteo del 27/11 |
| `atipico-duo.webp` | miniatura del video «Ayer bajé al poblao» (YouTube) | sin dato |
| `atipico-bariloche.webp`, `umbrales-quinteto.webp`, `en-vivo-piano.webp`, `taller-composicion.webp`, `teatro/oliva-olivo-escena.webp` | carrusel «2026 en números» de Instagram | sin dato |
| `discos/*.webp` | tapas de Spotify | de cada disco |
| `teatro/*.webp` | imágenes de las obras en su Linktree (Alternativa Teatral) | «El crimen»: María Josefa Vergara y Bruno Scarponi, según Alternativa Teatral; el resto sin dato |

Las miniaturas de los videos se cargan desde YouTube. La de «Zamba del silbador» es casi negra en YouTube.

## Fuentes del contenido

- Linktree (`linktr.ee/lsangelucci`): discos, teatro y enlaces.
- Tusclases: formación, grupos, arreglos, cómo son sus clases y dos reseñas.
- Teatrina: Atípico Dúo, gira europea y el taller en la Universidad Eötvös Loránd.
- Instagram: el posteo del 18/12/2026, en que comenta cada disco; «2026 en números» (1/12/2026); Flor de Fernet; Junín; Legislatura.
- ANBariloche (5/9/2026): los seis días del dúo en Bariloche.
- YouTube y Spotify: videos, temas y fechas de salida.
- Los autores de «Danzarín» (Julián Plaza) y «Gallo ciego» (Agustín Bardi) no salen de sus redes: son los conocidos de esos tangos.

## Qué falta de Lucas

- Que lea y corrija la biografía (`src/datos/sitio.js`) y el texto del dúo (`src/datos/atipico.js`). Entre otras cosas: que es de Junín, el papel que tuvo en «Oliva Olivo» y si los arreglos que figuran son todos suyos.
- Las reseñas de Tusclases están recortadas: confirmar que se pueden mostrar así, entre comillas.
- Fechas próximas (hoy no hay anunciadas; `proximas` en `src/datos/atipico.js`) y el mes de la función en Café La Compañía (marcado PROVISORIO).
- Fotos en alta, con crédito y permiso, sobre todo del dúo (las de hoy son miniaturas de video y selfies). Confirmar también la foto de Yaguii & Luquii.
- Cuál de los temas de «Línea H» es suyo.
- Institución de la diplomatura en Música Contemporánea.
- Si quiere mostrar precio de las clases (en Tusclases figura $35.000 la hora) y si da clases virtuales.
- Autor de las dos acuarelas.
- Si «Alfre Durañona» (Umbrales) y «Alfre Storti» (Línea H) son la misma persona, para nombrarlo igual en todo el sitio.
- Dominio propio, si lo va a tener.
