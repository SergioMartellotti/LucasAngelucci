import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { textos } from './datos/textos.js';

// La botonera de detalles tangueros: para probar cuánto tango se le pone al sitio.
// Cada grupo se aplica como un atributo en <html> (data-paleta, data-cinta…) y el CSS hace el resto
// (ver «Detalles tangueros» en styles.css). La elección queda guardada en el navegador de quien prueba.
// Ronda 1: lo que Sergio ya eligió (21/12/2026), fijo en `inicial`. Ronda 2: ideas nuevas, apagadas de entrada.
// Para fijar un diseño sin botonera: MOSTRAR_BOTONERA = false.
export const MOSTRAR_BOTONERA = true;

const siNo = (nota) => [
  { id: 'no', nombre: 'No', nota: nota.no },
  { id: 'si', nombre: 'Sí', nota: nota.si },
];

// `donde` dice qué mostrar con «Ver dónde»: la página (sin `pagina`, la actual) y el elemento.
// `prueba` es el valor que usa «Probar todo lo nuevo».
export const grupos = [
  // Ronda 2: nuevas
  {
    id: 'cinta',
    ronda: 2,
    nombre: 'Cinta en la portada',
    donde: { pagina: '', selector: '.portada-oficios' },
    prueba: 'si',
    opciones: siNo({
      no: '«Pianista · Compositor · Docente» en letra chica, suelta.',
      si: 'Los oficios dentro de una cinta con las puntas en cola de golondrina, como las cintas y banderines del fileteado.',
    }),
  },
  {
    id: 'capitalFileteada',
    ronda: 2,
    nombre: 'Capital fileteada',
    donde: { pagina: 'biografia', selector: '.bio-texto' },
    prueba: 'si',
    opciones: siNo({
      no: 'La letra capital de la biografía, grande y en rojo, sin más.',
      si: 'La capital en una tablita con doble filete y sombra de letrista, como las iniciales de los carteles fileteados.',
    }),
  },
  {
    id: 'remate',
    ronda: 2,
    nombre: 'Remate al final de los textos',
    donde: { pagina: 'biografia', selector: '.bio-texto p:last-of-type' },
    prueba: 'si',
    opciones: siNo({
      no: 'Los textos largos terminan sin adorno.',
      si: 'La biografía y el texto del dúo cierran con el corazón de la guarda: la piedra y dos volutas, como un colofón.',
    }),
  },
  {
    id: 'cartelContacto',
    ronda: 2,
    nombre: 'Contacto en cartel',
    donde: { pagina: '', selector: '.contacto-cartel' },
    prueba: 'si',
    opciones: siNo({
      no: 'El contacto del inicio en un recuadro liso.',
      si: 'El contacto del inicio como un cartel fileteado: doble filete, esquinas mordidas y esquineros con volutas.',
    }),
  },
  {
    id: 'pie',
    ronda: 2,
    nombre: 'Pie fileteado',
    donde: { selector: '.pie' },
    prueba: 'si',
    opciones: siNo({
      no: 'El pie oscuro, liso.',
      si: 'El pie enmarcado como una tabla de carro: doble filete claro, esquineros con volutas y piedras rojas sobre el fondo oscuro.',
    }),
  },
  {
    id: 'tercerColor',
    ronda: 2,
    nombre: 'Tercer color del filete',
    donde: { selector: '.guarda' },
    prueba: 'oro',
    opciones: [
      { id: 'no', nombre: 'Ninguno', nota: 'Los filetes en verde y rojo, nada más.' },
      { id: 'oro', nombre: 'Amarillo', nota: 'Las luces de las hojas y los filetes finos en amarillo, como el filete de los carros y colectivos.' },
      { id: 'celeste', nombre: 'Celeste', nota: 'Las luces y los filetes finos en celeste, el de las cintas argentinas del fileteado.' },
    ],
  },
  {
    id: 'pintar',
    ronda: 2,
    nombre: 'Filetes que se pintan',
    donde: { selector: '.guarda' },
    prueba: 'si',
    opciones: siNo({
      no: 'Las guardas ya están pintadas.',
      si: 'Cada guarda se pinta desde la piedra hacia afuera cuando aparece en pantalla, como un pincel. (Quien pide menos movimiento la ve quieta.)',
    }),
  },
  {
    id: 'letrista',
    ronda: 2,
    nombre: 'Botones de letrista',
    donde: { pagina: '', selector: '.portada .botones' },
    prueba: 'si',
    opciones: siNo({
      no: 'Botones con un borde.',
      si: 'Botones con un filete interior, como los recuadros que pintaban los letristas.',
    }),
  },
  {
    id: 'rombos',
    ronda: 2,
    nombre: 'Rombos',
    donde: { selector: '.encabezado-pagina .rotulo, .seccion .rotulo' },
    prueba: 'si',
    opciones: siNo({
      no: 'Rótulos sin adorno y el menú con una raya debajo de la página actual.',
      si: 'Un rombo rojo delante de cada rótulo y debajo de la página actual en el menú, como la piedra de las guardas.',
    }),
  },
  {
    id: 'cal',
    ronda: 2,
    nombre: 'Pared a la cal',
    prueba: 'si',
    opciones: siNo({
      no: 'Fondo liso.',
      si: 'Un grano muy suave en el fondo, como la pared encalada de un conventillo.',
    }),
  },

  // Ronda 1: ya elegida
  {
    id: 'paleta',
    ronda: 1,
    nombre: 'Colores',
    opciones: [
      { id: 'papel', nombre: 'Papel', nota: 'Crema de partitura vieja, tinta y bermellón.' },
      { id: 'farol', nombre: 'Farol', nota: 'De noche: azul oscuro y el ámbar de un farol de esquina.' },
      { id: 'conventillo', nombre: 'Conventillo', nota: 'Cal blanca, verde y rojo de fileteado, como una puerta de La Boca.' },
    ],
  },
  {
    id: 'esquinas',
    ronda: 1,
    nombre: 'Filetes en las fotos',
    donde: { pagina: '', selector: '.foto.es-portada' },
    opciones: [
      { id: 'no', nombre: 'No', nota: 'Fotos con un marco fino, sin adornos.' },
      { id: 'portada', nombre: 'Portada', nota: 'Solo el retrato de la portada lleva marco fileteado.' },
      { id: 'todas', nombre: 'Todas', nota: 'Todas las fotos grandes llevan marco fileteado.' },
    ],
  },
  {
    id: 'guardas',
    ronda: 1,
    nombre: 'Guardas entre secciones',
    donde: { selector: '.guarda' },
    opciones: siNo({ no: 'Una línea fina separa las secciones.', si: 'Una guarda de fileteado al centro de la línea: piedra, volutas, hojas de acanto y perlas.' }),
  },
  {
    id: 'cartel',
    ronda: 1,
    nombre: 'Nombre en cartel',
    donde: { pagina: '', selector: '.cartel' },
    opciones: siNo({ no: 'El nombre va suelto en la portada.', si: 'El nombre va dentro de un cartel con doble filete, como en los letreros pintados.' }),
  },
  {
    id: 'compas',
    ronda: 1,
    nombre: 'Compás de 2×4',
    donde: { selector: '.titulo' },
    opciones: siNo({ no: 'Títulos sin adorno.', si: 'Un 2/4 chiquito, como en la partitura, al lado de cada título.' }),
  },
  {
    id: 'fuelle',
    ronda: 1,
    nombre: 'Fuelle de bandoneón',
    donde: { selector: '.cabecera' },
    opciones: siNo({ no: 'Menú con una línea simple abajo.', si: 'Una tira con los pliegues del fuelle debajo del menú y arriba del pie.' }),
  },
  {
    id: 'titulos',
    ronda: 1,
    nombre: 'Letra de los títulos',
    donde: { selector: '.titulo' },
    opciones: [
      { id: 'normal', nombre: 'Piazzolla', nota: 'Piazzolla, una letra argentina (de Huerta Tipográfica) que se llama así por Astor.' },
      { id: 'marquesina', nombre: 'Marquesina', nota: 'Mayúsculas espaciadas de los años 20, como en las marquesinas de los cines y teatros de Corrientes.' },
    ],
  },
  {
    id: 'capital',
    ronda: 1,
    nombre: 'Letra capital',
    donde: { pagina: 'biografia', selector: '.bio-texto' },
    opciones: siNo({ no: 'La biografía empieza como cualquier párrafo.', si: 'La primera letra de la biografía, grande y en color, como en las partituras de tango antiguas.' }),
  },
  {
    id: 'tono',
    ronda: 1,
    nombre: 'Tono de las fotos',
    opciones: [
      { id: 'color', nombre: 'Color', nota: 'Las fotos como son.' },
      { id: 'sepia', nombre: 'Sepia', nota: 'Fotos viradas al sepia, como las postales de la Guardia Vieja.' },
      { id: 'byn', nombre: 'Blanco y negro', nota: 'Todas las fotos en blanco y negro.' },
    ],
  },
  {
    id: 'firulete',
    ronda: 1,
    nombre: 'Firulete en los enlaces',
    donde: { pagina: '', selector: '.enlace-flecha' },
    opciones: siNo({
      no: 'Enlaces subrayados.',
      si: 'Al pasar el mouse, el subrayado de los enlaces con flecha se pinta como un filete que termina en rulo; en los enlaces del texto, se ondula.',
    }),
  },
  {
    id: 'lunfardo',
    ronda: 1,
    nombre: 'Textos con lunfardo',
    donde: { pagina: '', selector: '.portada .botones' },
    opciones: siNo({ no: 'Botones y títulos en castellano llano.', si: 'Algunos botones y títulos en lunfardo: «junar», «bulín», «yunta», «laburo».' }),
  },
];

// Lo elegido en la ronda 1 (copiado de la botonera por Sergio) y la ronda 2 apagada.
export const inicial = {
  cinta: 'no',
  capitalFileteada: 'no',
  remate: 'no',
  cartelContacto: 'no',
  pie: 'no',
  tercerColor: 'no',
  pintar: 'no',
  letrista: 'no',
  rombos: 'no',
  cal: 'no',
  paleta: 'conventillo',
  esquinas: 'portada',
  guardas: 'si',
  cartel: 'no',
  compas: 'no',
  fuelle: 'no',
  titulos: 'normal',
  capital: 'si',
  tono: 'color',
  firulete: 'si',
  lunfardo: 'no',
};

// Todo lo nuevo prendido, para ver la segunda ronda de una vez.
export const todoLoNuevo = {
  ...inicial,
  ...Object.fromEntries(grupos.filter((g) => g.ronda === 2).map((g) => [g.id, g.prueba])),
};

// Clave nueva para la segunda ronda: lo probado en la primera no se mezcla.
const CLAVE = 'la-detalles-2';

function validos(o) {
  const salida = { ...inicial };
  for (const g of grupos) {
    if (g.opciones.some((op) => op.id === o?.[g.id])) salida[g.id] = o[g.id];
  }
  return salida;
}

export function detallesGuardados() {
  if (!MOSTRAR_BOTONERA) return inicial;
  try {
    return validos(JSON.parse(localStorage.getItem(CLAVE) || '{}'));
  } catch {
    return inicial;
  }
}

const colorBarra = { papel: '#f4ede1', farol: '#14161c', conventillo: '#f7f4ec' };

export function aplicarDetalles(detalles) {
  const raiz = document.documentElement;
  for (const g of grupos) raiz.dataset[g.id] = detalles[g.id];
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colorBarra[detalles.paleta]);
}

export function useDetallesGuardados() {
  const [detalles, setDetalles] = useState(detallesGuardados);

  useEffect(() => {
    aplicarDetalles(detalles);
    if (MOSTRAR_BOTONERA) {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(detalles));
      } catch {
        // sin almacenamiento (modo privado): la elección dura hasta cerrar la pestaña
      }
    }
  }, [detalles]);

  const elegir = useCallback((grupo, valor) => setDetalles((d) => ({ ...d, [grupo]: valor })), []);
  const reiniciar = useCallback(() => setDetalles(inicial), []);
  const probarTodo = useCallback(() => setDetalles(todoLoNuevo), []);

  return { detalles, elegir, reiniciar, probarTodo };
}

export const DetallesContexto = createContext(inicial);

// Devuelve el texto de interfaz según esté prendido o no el lunfardo.
export function useTexto() {
  const { lunfardo } = useContext(DetallesContexto);
  const tabla = lunfardo === 'si' ? textos.lunfardo : textos.normal;
  return (clave) => tabla[clave] ?? textos.normal[clave];
}
