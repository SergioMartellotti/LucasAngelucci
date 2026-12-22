// Datos generales: menú, contacto, redes y biografía.
// Fuentes: su Linktree, su perfil de Tusclases, Teatrina y sus posteos de Instagram (diciembre de 2026).

export const paginas = [
  { id: '', nombre: 'Inicio' },
  { id: 'biografia', nombre: 'Biografía' },
  { id: 'atipico-duo', nombre: 'Atípico Dúo' },
  { id: 'proyectos', nombre: 'Proyectos' },
  { id: 'composicion', nombre: 'Composición' },
  { id: 'discos', nombre: 'Discos' },
  { id: 'videos', nombre: 'Videos' },
  { id: 'clases', nombre: 'Clases' },
  { id: 'contacto', nombre: 'Contacto' },
];

export const correo = 'lsangelucci@gmail.com';

export const redes = [
  { id: 'instagram', nombre: 'Instagram', usuario: '@lsangelucci', url: 'https://www.instagram.com/lsangelucci/' },
  { id: 'youtube', nombre: 'YouTube', usuario: '@lsangelucci', url: 'https://www.youtube.com/@lsangelucci' },
  { id: 'spotify', nombre: 'Spotify', usuario: 'Lucas Angelucci', url: 'https://open.spotify.com/intl-es/artist/5iiaWHz54xFbLNUTgVP5Q1' },
];

// Lo que dice su Linktree debajo del nombre.
export const oficios = ['Pianista', 'Compositor', 'Docente'];

// Cierre del inicio: un solo lugar para escribirle, sea por conciertos, el dúo o clases.
export const contacto = {
  rotulo: 'Conciertos · Atípico Dúo · arreglos · clases',
  texto: 'Para contratar a Lucas o al dúo, encargar arreglos o música para teatro, o consultar por clases.',
};

export const presentacion =
  'Tango, folklore y música de cámara desde Buenos Aires. Toca en Atípico Dúo y en Umbrales Quinteto, compone para piano solo y para sus grupos, arregla y da clases de piano.';

// Biografía armada con lo que él cuenta en Tusclases, Teatrina e Instagram.
// PROVISORIO: conviene que Lucas la lea y la corrija antes de publicar.
export const biografia = {
  breve:
    'Pianista, compositor, arreglador y docente. Juninense, vive en Buenos Aires. Se formó en el Conservatorio Manuel de Falla y toca tango en Atípico Dúo, junto a Paula Di Pardo, y en Umbrales Quinteto.',
  parrafos: [
    'Lucas Angelucci es pianista, compositor, arreglador y docente. Es de Junín, en la provincia de Buenos Aires, y vive en la Ciudad de Buenos Aires.',
    'Egresó del Conservatorio Superior de Música Manuel de Falla en la especialidad Música Popular Argentina y también del Taller de Composición del mismo conservatorio. Hoy termina la especialidad de Piano Académico y empieza una diplomatura en Música Contemporánea. Estudió además en el CIMAP.',
    'El tango ocupa un lugar central en su música. Con la flautista y cantante Paula Di Pardo forma Atípico Dúo, que lleva los clásicos del 2×4 a la flauta y el piano con arreglos propios. En 2025 el dúo hizo una gira por Hungría, España, Francia y Croacia, con conciertos y clases, y dio un taller de lunfardo y un concierto didáctico en la Universidad Eötvös Loránd de Budapest. En 2026 sumó más de veinte funciones entre Buenos Aires y Bariloche, muchas con su espectáculo «Tango y tarot».',
    'Toca también en Umbrales Quinteto, de tango contemporáneo, con el que grabó «Paseo» (2023) y prepara el tercer disco, y en el trío de «Línea H», con Alfre Storti y Aixa Marquez. Pasó por el rock de Gramonautas, el Ensamble Folklórico Panambí y la Orquesta de Tango del conservatorio.',
    'Como arreglador trabajó para conciertos de hip-hop (Homer, Malandro, Falke), rock, folklore (Ensamble Panambí, Alexandra Vega) y teatro: «El crimen», «Luz de mí» y «Oliva Olivo, adicta a los patanes». En 2026 grabó y estrenó «Un día en la vida», su primera suite para piano solo.',
    'Da clases de piano en escuelas de música públicas de la Ciudad, acompaña clases de danza —tango y clásica— y estudiantes de canto, y enseña en forma particular en Balvanera.',
  ],
  formacion: [
    { titulo: 'Música Popular Argentina', lugar: 'Conservatorio Superior de Música Manuel de Falla', estado: 'Egresado' },
    { titulo: 'Taller de Composición', lugar: 'Conservatorio Superior de Música Manuel de Falla', estado: 'Egresado' },
    { titulo: 'Piano Académico', lugar: 'Conservatorio Superior de Música Manuel de Falla', estado: 'En curso' },
    { titulo: 'Diplomatura en Música Contemporánea', lugar: '', estado: 'Iniciando' }, // PROVISORIO: falta la institución,
    { titulo: 'Estudios de piano', lugar: 'CIMAP', estado: '' },
  ],
};
