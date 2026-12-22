// Obra propia, composiciones compartidas y arreglos.

export const suite = {
  titulo: 'Un día en la vida',
  subtitulo: 'Suite para piano solo',
  anio: 2026,
  estreno: 'Grabada y estrenada en 2026; salió el 26 de julio.',
  tapa: 'discos/un-dia.webp',
  texto:
    'Su primera obra para piano solo: tres momentos de un mismo día. La tapa es una acuarela de Lucas tocando.',
  movimientos: [
    { nombre: 'Mañana', duracion: '1:54' },
    { nombre: 'Siesta', duracion: '1:31' },
    { nombre: 'Plaza', duracion: '1:38' },
  ],
  video: 'PpbIRkD-WUg',
  spotify: 'https://open.spotify.com/intl-es/album/4kLc5jNqFxlYUQ6DeXiksu',
};

export const obras = [
  {
    titulo: 'Línea H',
    detalle: 'EP de trío (2026), con composiciones de cada integrante: «Dos tríos y tres dúos», «Morph» y «Cuerpo a tierra».',
    // PROVISORIO: falta saber cuál de los tres temas es suyo.
  },
  { titulo: 'Flores en el hormigón', detalle: 'Composición colectiva.', video: 'uEWkthklSMs' },
  { titulo: 'Juan', detalle: 'Composición colectiva con Melusa.', video: 'BeXg1qOVIno' },
  { titulo: 'Gramonautas', detalle: 'El segundo tema del EP de 2013 es suyo.' },
];

export const arreglosPropios = [
  { titulo: 'Tangos para flauta y piano', detalle: 'Todo el repertorio de Atípico Dúo, entre ellos «Flor de Fernet», «Oblivion» y «Adiós Nonino».' },
  { titulo: 'Zamba de la sirena', detalle: 'Del Cuchi Leguizamón, arreglada para cuarteto.', video: 'dl27xECyQ1U' },
  { titulo: 'Desafinado y Triste', detalle: 'Bossa nova de Jobim, arreglada con Aixa Marquez.', video: 'DyZWNXFk73E' },
  { titulo: 'La Caú', detalle: 'Transcripción del arreglo de Rudi y Niní Flores para este chamamé.', video: 'I3lcwbrFQ4A' },
];

export const taller =
  'Es egresado del Taller de Composición del Conservatorio Manuel de Falla. El 26 de noviembre de 2026 tocó en la ceremonia de reconocimiento al taller en la Legislatura porteña, junto a Martín Proscia y Geraldine Ruiz.';
