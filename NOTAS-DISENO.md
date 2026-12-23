# Lucas Angelucci: notas de diseño

Sitio de Lucas Angelucci: pianista, compositor, arreglador y docente, de Junín y radicado en Buenos Aires.

- **Versiones 1 y 2** (21/12/2026): tapa de partitura y fileteado porteño. Están en `main`, que es lo publicado.
- **Rediseño** (rama `rediseno`, 23/12/2026): sitio hecho de cero con las skills nuevas (taste-skill 2.5 y frontend-design). Usa los mismos datos y las mismas fotos que la versión 2, con otra estética y una botonera de arreglos. No se publica hasta unirlo a `main`.

## Cómo verlo

- En desarrollo: `npm run dev` dentro de la carpeta, o `lucas-angelucci` en `webs/.claude/launch.json` (puerto 5410).
- Como queda publicado: `npm run build` y después `lucas-angelucci-publicado` (puerto 4410, en `/LucasAngelucci/`).
- Para ver la versión 2 hay que pasar a `main` (`git switch main`). La rama `rediseno` no toca nada de lo publicado.
- Se publica en `sergiomartellotti.github.io/LucasAngelucci/` con GitHub Actions al subir a `main`.

## De dónde sale la estética

La idea es que parezca el sitio de un músico que trabaja, no una pieza de arte. La skill lo trata como servicio: a Lucas lo contratan para conciertos, arreglos, música de teatro y clases. Todo va por pantallas, con fotos reales en cada una, y la luz de escena es el único color fuerte.

- **El fucsia** sale de las fotos: la luz de escena de los videos del dúo y el título rosa de «Luz de mí». Va sobre blanco roto y negro puro, sin cremas ni marrones de «tango antiguo».
- **El inicio va por pantallas.** En la compu cada sección mide justo una pantalla (el teatro, dos) y todas las columnas partidas cortan en la misma línea: 5 columnas de texto y 7 de foto o video.
- **Un solo gesto llamativo por pantalla:**
  - la portada entra una vez al cargar: el título sube línea por línea y la foto se asienta;
  - el teatro se queda quieto mientras se baja y cada obra abre su texto y cambia la foto;
  - la frase sobre las clases se enciende palabra por palabra.
- **El programa de mano:** los grupos del inicio llevan puntos guía hasta el género, como el programa de un concierto. Es el único guiño de época.
- **Sorteado, no elegido a gusto.** La skill sortea portada, paleta, letra, menú, pie, cierre, ritmo, botones y marca, con historial para no repetir entre proyectos. Lo que salió está en el comentario al principio de `<body>` en `index.html`. Las otras opciones del sorteo están en la botonera.
- **Distinto de los otros sitios de `webs/`:**
  - Esteban: verde y Playfair;
  - Matías: ocre, carrusel y menú abajo;
  - Amalia: portada en dos mitades y bordó;
  - Mariana: fanzine negro y rojo;
  - Claudia: acuarela;
  - la versión 2 de Lucas: cal, filetes y Piazzolla.

  Acá: Work Sans, blanco y negro con fucsia, fotos grandes y pantallas enteras.

## Páginas

Rutas con `#/` (`src/ruta.js`). Los enlaces llevan la dirección del sitio delante (`/LucasAngelucci/#/videos`): es la misma página, así que el navegador solo cambia el hash.

| Página | Qué tiene |
| --- | --- |
| Inicio | Portada partida con el aviso del video nuevo; la suite «Un día en la vida» con sus movimientos y el video; Atípico Dúo con sus años y dos fotos; grupos (programa de mano); música para teatro (fija mientras se baja); cuatro discos; la frase de las clases; clases con una reseña; cierre con foto y pie negro |
| Biografía | Retrato, texto largo, arreglos para otros y formación |
| Atípico Dúo | Encabezado con «Contratar al dúo», el estreno de «Flor de Fernet», el dúo, integrantes, espectáculos y talleres, fechas y funciones hechas |
| Proyectos | Cada grupo con su video, foto o tapa; la banda de teatro con las tres obras; arreglos para otros. `?p=id` baja hasta el grupo |
| Composición | La suite, composiciones con sus grupos, arreglos y el taller |
| Discos | Los nueve, de 2026 a 2013, con temas y enlaces. `?d=id` baja hasta el disco |
| Videos | Filtros por tipo; `?v=CÓDIGO` pone uno grande arriba |
| Clases | Encabezado con consulta, para quien empieza y para quien ya toca, temas, reseñas y escuelas |
| Contacto | Formulario que arma el correo (el sitio no tiene servidor) y sus redes. `?motivo=duo` o `?motivo=clases` elige el motivo |

**En el celular:**

- el inicio muestra tres grupos y cuatro discos en dos filas;
- cada sección ocupa al menos una pantalla, así nunca asoma la siguiente;
- el aviso del video es una tarjeta chica sobre la foto;
- el teatro queda como lista quieta;
- el menú se abre a pantalla completa.

## Paleta y tipografías

Blanco, negro y fucsia (card-pastels, la paleta sorteada):

| Color | Uso |
| --- | --- |
| Blanco roto `#f7f7f5` | fondo |
| Gris `#ebebe8` | tarjetas y fondos de foto |
| Negro `#000000` | texto, banda del teatro y pie |
| Suave `#666662` | texto secundario |
| Fucsia `#d0106f` | botones, años del dúo, palabras encendidas y raya de la cita |

- **Work Sans** (`@fontsource-variable/work-sans`) en títulos y texto, con la cursiva.
- En la botonera también están **Source Serif 4 con Libre Franklin** y **Hanken Grotesk**. Por eso hay cuatro dependencias de letras; solo se descarga la que se usa.

## La botonera de arreglos

Botón «Arreglos», abajo a la derecha:

- El panel tiene una fila por grupo y un punto en la opción con la que se armó el diseño.
- Lo elegido se guarda en el navegador de quien prueba (clave `la-arreglos-1`).
- **Copiar la elección** deja el texto listo para pegar en un mensaje.
- **Volver a lo sorteado** deshace los cambios.
- El código: los datos en `src/arreglos.js`, el panel en `src/componentes/Arreglos.jsx` y los estilos en `styles.css` (selectores `html[data-…]`).

| Grupo | Opciones (la primera es la sorteada) |
| --- | --- |
| Colores | Blanco, negro y fucsia · Papel y nogal · Hueso y oliva |
| Letras | Work Sans · Source Serif con Libre Franklin · Hanken Grotesk |
| Fotos | Color · Blanco y negro |
| Banda del teatro | Negra · Gris · Sin banda |
| Menú | Páginas al centro · Nombre al centro · Páginas a la derecha |
| Botones | Bloque · Con borde · Tonales · Con flecha |
| Esquinas | Suaves · Rectas · Redondas |
| Movimiento | Con animaciones · Todo quieto |

Para fijar el diseño sin botonera: cambiar el orden de las opciones en `src/arreglos.js` (la primera es la que vale) y poner `MOSTRAR_BOTONERA = false`.

## Los momentos de la skill

- «Música para teatro» usa **pinned-chapters**: la sección queda quieta y cada obra abre su texto y cambia la foto.
- La frase de las clases usa **word-highlight**: se enciende palabra por palabra.
- Los archivos están en `public/assets/moments/`, copiados de la skill sin cambios. Se cargan sueltos con `src/momentos/useMomento.js`, que los monta y desmonta con React.
- Su CSS está pegado tal cual al final de `styles.css`. Las clases `mo-…`, `is-live` e `is-done` son de la skill.
- Con «Todo quieto» o con movimiento reducido, el teatro queda como lista y la frase, entera encendida.
- La línea de `<head>` que marca `html.m-enter` también es de la skill: sin ella, la portada no anima su entrada.

## Revisión con la skill

El revisor de la skill (`gate.mjs`, sobre `http://localhost:5410/`) terminó en **GATE: PASS**, con dos excepciones anotadas en `.taste-skill/waivers.json`:

- **copy-headings:** el revisor busca sustantivos en inglés. Los títulos están en castellano y cada uno nombra su sección.
- **nav-covers:** el botón «Arreglos» flota sobre el texto en el celular. Es la botonera, que se apaga antes de publicar.

`.taste-skill/` (historial del sorteo, capturas y registros) no se sube: está en `.gitignore`.

## Qué se probó y se descartó

- **Portada de video y portada de foto a sangre**, sorteadas antes que la partida:
  - el único fotograma de video deja a Lucas debajo del texto y trae títulos pegados;
  - la foto a pantalla completa pide 1920 px y la más grande que hay mide 1100.
- **Columnas con cortes distintos** (4 + 8 en la suite, 6 + 6 en la portada): el revisor pide una sola línea de corte en todo el inicio. Con 5 + 7 la foto y el video ganan lugar.
- **La foto de clases a la izquierda:** daba ritmo, pero la skill pide texto a la izquierda en toda columna partida.
- **La frase de las clases centrada en la compu:** quedaba pegada al título siguiente. En la compu va arriba y en el celular, centrada.
- **Un bloque de «biografía para prensa»:** no hay datos de un servicio así, y no se inventa.
- **La cita con un filete al costado:** corría el texto fuera de la línea de la columna. Quedó una raya corta fucsia arriba.

## De dónde salen las fotos

Todas de sus redes; **falta el permiso y el crédito de los fotógrafos**. Varias son chicas (la mayor mide 1100 px): conviene pedirlas en alta.

| Archivo | Origen | Autor |
| --- | --- | --- |
| `retrato-puerta.webp`, `retrato-puerta-ancho.webp` | foto de perfil de su Linktree | sin dato |
| `retrato-piano.webp` | imagen de «Clases de Piano» en su Linktree (600 px; en clases se ve un poco ampliada) | sin dato |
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
- Instagram:
  - el posteo del 18/12/2026, en el que comenta cada disco;
  - «2026 en números» (1/12/2026);
  - los posteos de Flor de Fernet, de Junín y de la Legislatura.
- ANBariloche (5/9/2026): los seis días del dúo en Bariloche.
- YouTube y Spotify: videos, temas y fechas de salida.
- Los autores de «Danzarín» (Julián Plaza) y «Gallo ciego» (Agustín Bardi) no salen de sus redes: son los conocidos de esos tangos.

## Qué falta de Lucas

- Que lea y corrija:
  - la biografía (`src/datos/sitio.js`);
  - el texto del dúo (`src/datos/atipico.js`);
  - los textos del inicio (`src/datos/inicio.js`).

  Entre otras cosas: que es de Junín, el papel que tuvo en «Oliva Olivo» y si los arreglos que figuran son todos suyos.
- Las reseñas de Tusclases están recortadas: confirmar que se pueden mostrar así, entre comillas. En el inicio va la de Rubén.
- Fechas próximas: hoy no hay ninguna anunciada (`proximas` en `src/datos/atipico.js`). Falta también el mes de la función en Café La Compañía, marcado PROVISORIO.
- Fotos en alta, con crédito y permiso, sobre todo:
  - del dúo (las de hoy son miniaturas de video y selfies);
  - la de clases.

  Confirmar también la foto de Yaguii & Luquii.
- Cuál de los temas de «Línea H» es suyo.
- Institución de la diplomatura en Música Contemporánea.
- Si quiere mostrar precio de las clases (en Tusclases figura $35.000 la hora) y si da clases virtuales.
- Autor de las dos acuarelas.
- Si «Alfre Durañona» (Umbrales) y «Alfre Storti» (Línea H) son la misma persona, para nombrarlo igual en todo el sitio.
- Dominio propio, si lo va a tener.
