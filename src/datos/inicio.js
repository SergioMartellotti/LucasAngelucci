// Textos del inicio. Los hechos salen de los otros archivos de datos; acá va cómo se dicen en cada sección.

export const portada = {
  titulo: 'Pianista y compositor de tango',
  bajada: 'Lucas Angelucci toca en Atípico Dúo y Umbrales Quinteto, arregla para teatro y da clases de piano en Balvanera, Buenos Aires.',
  foto: 'retrato-puerta.webp',
  alt: 'Lucas Angelucci de traje negro, delante de un portón de madera con tachas de bronce.',
  aviso: {
    rotulo: 'Video nuevo, diciembre de 2026',
    titulo: '«Flor de Fernet», con Atípico Dúo',
  },
};

export const duo = {
  titulo: 'Atípico Dúo, tango para flauta y piano',
  bajada: 'Con Paula Di Pardo en flauta traversa y voz: los clásicos del 2×4, con arreglos de Lucas y letras nuevas.',
  hitos: [
    { anio: '2022', texto: 'Primer EP de tangos para flauta y piano' },
    { anio: '2025', texto: 'Gira por Hungría, España, Francia y Croacia' },
    { anio: '2026', texto: 'Más de veinte funciones entre Buenos Aires y Bariloche' },
  ],
  fotos: [
    { archivo: 'atipico-duo.webp', alt: 'Lucas Angelucci y Paula Di Pardo en un escenario; ella habla con un micrófono en la mano.' },
    { archivo: 'atipico-bariloche.webp', alt: 'Paula y Lucas sonrientes frente a un ventanal, con el lago Nahuel Huapi de fondo.' },
  ],
};

export const suiteInicio = {
  titulo: '«Un día en la vida», suite para piano solo',
  bajada: 'Su primera obra para piano solo, grabada y estrenada en 2026: tres momentos de un mismo día.',
  poster: 'acuarela-piano.webp',
};

export const grupos = {
  titulo: 'Grupos y proyectos',
  bajada: 'Tango contemporáneo, folklore, canción, rock y música de cámara.',
  foto: 'umbrales-quinteto.webp',
  alt: 'Los cinco integrantes de Umbrales Quinteto en un escenario oscuro, uno con un contrabajo.',
};

export const teatroInicio = {
  titulo: 'Música para teatro',
};

export const discosInicio = {
  titulo: 'Discos',
  bajada: 'Las grabaciones más nuevas de las nueve en las que toca, compone o arregla.',
  // «Un día en la vida» ya tiene su sección arriba, con la misma acuarela de tapa.
  ids: ['linea-h', 'paseo', 'atipico-duo', 'folklore-urbano'],
};

export const enunciado = {
  rotulo: 'Cómo son las clases',
  // De su perfil de Tusclases, palabra por palabra. Lo que va entre ** se enciende en fucsia.
  texto: 'Desde la primera clase se tocan obras cortas o fragmentos más que ejercicios, y en esas piezas se aprenden maneras de acompañarse: con partitura, con cifrados, **de oído** y de memoria.',
};

export const clasesInicio = {
  titulo: 'Clases de piano en Balvanera',
  bajada: 'Piano, piano armónico, interpretación e iniciación, en tango, folklore y música académica. Más de cinco años dando clases.',
  foto: 'retrato-piano.webp',
  alt: 'Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared.',
};

export const cierre = {
  titulo: 'Para contratar a Lucas o al dúo',
  bajada: 'Conciertos, arreglos, música para teatro y clases de piano.',
  foto: 'en-vivo-piano.webp',
  alt: 'Lucas sentado junto al piano, sonriente, en un escenario con cortina negra; atrás, un músico con un bombo.',
};
