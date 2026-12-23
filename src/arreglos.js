import { useCallback, useEffect, useState } from 'react';

// Arreglos: las variantes del diseño que se prueban desde la botonera.
// Cada fila sale de un sorteo de taste-skill y la primera opción es la que salió.
// Las demás son las alternativas que dio el mismo sorteo, para que Sergio y Lucas elijan.
export const grupos = [
  {
    id: 'paleta',
    nombre: 'Colores',
    opciones: [
      { id: 'fucsia', nombre: 'Blanco, negro y fucsia' },
      { id: 'nogal', nombre: 'Papel y nogal' },
      { id: 'oliva', nombre: 'Hueso y oliva' },
    ],
  },
  {
    id: 'letra',
    nombre: 'Letras',
    opciones: [
      { id: 'work', nombre: 'Work Sans' },
      { id: 'serif', nombre: 'Source Serif con Libre Franklin' },
      { id: 'hanken', nombre: 'Hanken Grotesk' },
    ],
  },
  {
    id: 'fotos',
    nombre: 'Fotos',
    opciones: [
      { id: 'color', nombre: 'Color' },
      { id: 'byn', nombre: 'Blanco y negro' },
    ],
  },
  {
    id: 'banda',
    nombre: 'Banda del teatro',
    opciones: [
      { id: 'negra', nombre: 'Negra' },
      { id: 'gris', nombre: 'Gris' },
      { id: 'clara', nombre: 'Sin banda' },
    ],
  },
  {
    id: 'menu',
    nombre: 'Menú',
    opciones: [
      { id: 'centrado', nombre: 'Páginas al centro' },
      { id: 'partido', nombre: 'Nombre al centro' },
      { id: 'derecha', nombre: 'Páginas a la derecha' },
    ],
  },
  {
    id: 'botones',
    nombre: 'Botones',
    opciones: [
      { id: 'bloque', nombre: 'Bloque' },
      { id: 'solidos', nombre: 'Con borde' },
      { id: 'tonales', nombre: 'Tonales' },
      { id: 'flecha', nombre: 'Con flecha' },
    ],
  },
  {
    id: 'bordes',
    nombre: 'Esquinas',
    opciones: [
      { id: 'suaves', nombre: 'Suaves' },
      { id: 'rectas', nombre: 'Rectas' },
      { id: 'redondas', nombre: 'Redondas' },
    ],
  },
  {
    id: 'movimiento',
    nombre: 'Movimiento',
    opciones: [
      { id: 'con', nombre: 'Con animaciones' },
      { id: 'quieto', nombre: 'Todo quieto' },
    ],
  },
];

// Cambiar a false para publicar el sitio sin la botonera.
export const MOSTRAR_BOTONERA = true;

const CLAVE = 'la-arreglos-1';

export const sorteados = Object.fromEntries(grupos.map((g) => [g.id, g.opciones[0].id]));

const valido = (grupo, valor) => grupos.find((g) => g.id === grupo)?.opciones.some((o) => o.id === valor);

export function arreglosGuardados() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE) || '{}');
    const limpios = Object.fromEntries(Object.entries(guardados).filter(([g, v]) => valido(g, v)));
    return { ...sorteados, ...limpios };
  } catch {
    return { ...sorteados };
  }
}

// Cada arreglo queda como atributo en <html> (data-paleta="nogal") y el CSS hace el resto.
export function aplicarArreglos(arreglos) {
  const raiz = document.documentElement;
  Object.entries(arreglos).forEach(([grupo, valor]) => {
    raiz.dataset[grupo] = valor;
  });
  const fondo = getComputedStyle(raiz).getPropertyValue('--bg').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', fondo || '#f7f7f5');
}

export function useArreglos() {
  const [arreglos, setArreglos] = useState(arreglosGuardados);

  useEffect(() => {
    aplicarArreglos(arreglos);
    const distintos = Object.fromEntries(Object.entries(arreglos).filter(([g, v]) => sorteados[g] !== v));
    if (Object.keys(distintos).length) localStorage.setItem(CLAVE, JSON.stringify(distintos));
    else localStorage.removeItem(CLAVE);
  }, [arreglos]);

  const elegir = useCallback((grupo, valor) => setArreglos((a) => ({ ...a, [grupo]: valor })), []);
  const volverAlSorteo = useCallback(() => setArreglos({ ...sorteados }), []);

  return { arreglos, elegir, volverAlSorteo };
}

// El texto que se copia para mandar la elección por mensaje.
export function textoDeEleccion(arreglos) {
  const lineas = grupos.map((g) => {
    const opcion = g.opciones.find((o) => o.id === arreglos[g.id]);
    const marca = arreglos[g.id] === sorteados[g.id] ? '' : ' (cambiado)';
    return `${g.nombre}: ${opcion.nombre}${marca}`;
  });
  return ['Arreglos elegidos para la web de Lucas Angelucci', ...lineas].join('\n');
}
