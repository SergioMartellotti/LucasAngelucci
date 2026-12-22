// Grupos, dúos, teatro y acompañamiento. Atípico Dúo tiene su propia página (datos en atipico.js).

export const proyectos = [
  {
    id: 'umbrales',
    nombre: 'Umbrales Quinteto',
    genero: 'Tango contemporáneo',
    foto: 'umbrales-quinteto.webp',
    alt: 'Los cinco integrantes de Umbrales Quinteto en un escenario oscuro, uno con un contrabajo.',
    texto:
      'Quinteto de tango contemporáneo y música de cámara. Con ellos grabó «Paseo» (2023), sobre composiciones nuevas de Alfre Durañona; fue el segundo disco del grupo y el primero con su piano. En diciembre de 2026 empezaron a grabar el tercero.',
    disco: 'paseo',
    enlaces: [{ nombre: 'Instagram', url: 'https://www.instagram.com/umbrales.quinteto/' }],
  },
  {
    id: 'linea-h',
    nombre: 'Línea H',
    genero: 'Trío con Alfre Storti y Aixa Marquez',
    texto:
      'Un trío en el que cada integrante trae sus composiciones. El EP «Línea H» salió en octubre de 2026 con tres temas: «Dos tríos y tres dúos», «Morph» y «Cuerpo a tierra». Con Aixa también arregló bossa nova de Jobim.',
    disco: 'linea-h',
    enlaces: [{ nombre: 'Escuchar en Spotify', url: 'https://open.spotify.com/intl-es/album/1D5fr2CTP7MQHeNeJmb0z4' }],
  },
  {
    id: 'yaguii',
    nombre: 'Yaguii & Luquii',
    genero: 'Dúo con Yaguii Feldman',
    foto: 'en-vivo-piano.webp',
    alt: 'Lucas sentado al piano, sonriente, en un escenario con cortina negra; atrás, un músico con un bombo.',
    texto: 'Dúo con Yaguii Feldman para peñas y canciones, con humor y loops. En 2026 hicieron dos peñas.',
    video: 'FNM6LTzwNPs',
    enlaces: [{ nombre: 'Instagram de Yaguii', url: 'https://www.instagram.com/yaguiifeldman/' }],
  },
  {
    id: 'alexandra-vega',
    nombre: 'Alexandra Vega y equipo',
    genero: 'Folklore, tango y lied',
    texto:
      'Pianista y arreglador del equipo de la cantante Alexandra Vega: en 2026 hicieron ocho o nueve conciertos de folklore, tango, lieder, repertorio colombiano y pre-Cosquín.',
    enlaces: [{ nombre: 'Instagram de Alexandra', url: 'https://www.instagram.com/alexandra.vega.mus/' }],
  },
  {
    id: 'camara',
    nombre: 'Música de cámara',
    genero: 'Repertorio académico',
    texto:
      'Schubert con Gero Gruszko, Brouwer con Mateo Astrisky y el «Épitaphe de Jean Harlow» de Koechlin con Rafa y Mauro Miguelito, en el Conservatorio Manuel de Falla. Como solista, Debussy, Satie y Dvořák.',
    video: 'wDFF1F1gIYg',
  },
  {
    id: 'panambi',
    nombre: 'Ensamble Folklórico Panambí',
    genero: 'Folklore urbano',
    texto: 'Con el ensamble grabó «Folklore urbano» (2022), con arreglos de Nahuel Quipildor. Fue el segundo disco del grupo y el primero con piano.',
    disco: 'folklore-urbano',
  },
  {
    id: 'gramonautas',
    nombre: 'Gramonautas',
    genero: 'Rock',
    texto: 'Su banda de rock: teclados, piano, voz y coros en el EP «Gramonautas» (2013) y el disco «Avignon» (2016), compuestos y arreglados en grupo.',
    disco: 'avignon',
  },
];

// Teatro: lo que figura en su Linktree y en Alternativa Teatral.
export const teatro = [
  {
    id: 'oliva-olivo',
    titulo: 'Oliva Olivo, adicta a los patanes',
    anio: 2026,
    rol: 'En escena y música',
    imagen: 'teatro/oliva-olivo-escena.webp',
    alt: 'Escena de «Oliva Olivo»: tres intérpretes en un escenario con cortina dorada.',
    texto: 'Comedia de Paulina Guisa, con dirección de Andrea Maliachi. Funciones en El Piso y en Fandango Teatro.',
    url: 'https://www.alternativateatral.com/obra102184-oliva-olivo-adicta-a-los-patanes',
  },
  {
    id: 'luz-de-mi',
    titulo: 'Luz de mí',
    anio: 2025,
    rol: 'Piano en escena',
    imagen: 'teatro/luz.webp',
    alt: 'Afiche de «Luz de mí»: una mujer sentada en la penumbra y el título en letras rosas.',
    texto: 'Unipersonal de Flavia De Luca con canciones de Luz Casal, dirigido por Juan Skretkowicz. En La Vieja Guarida y Tadrón Teatro.',
    url: 'https://www.alternativateatral.com/obra85732-luz-de-mi',
  },
  {
    id: 'el-crimen',
    titulo: 'El crimen',
    anio: 2024,
    rol: 'Música en vivo',
    imagen: 'teatro/crimen.webp',
    alt: 'Escena de «El crimen»: un actor con sobretodo bajo luz verde.',
    texto: 'Comedia de misterio de creación colectiva, con dramaturgia y dirección de Eliana Lilo.',
    url: 'https://www.alternativateatral.com/obra89033-el-crimen',
  },
];

// Arreglos para otros géneros, según su perfil de Tusclases.
export const arreglos = ['Hip-hop: Homer, Malandro y Falke', 'Rock: Gramonautas e invitaciones', 'Folklore: Ensamble Panambí y Alexandra Vega', 'Teatro: «El crimen», «Luz de mí», «Oliva Olivo»'];
