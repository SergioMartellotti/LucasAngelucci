import { useEffect, useState } from 'react';

// Rutas con «#» para que funcione en GitHub Pages sin configuración extra:
//   #/biografia   #/videos?c=atipico
const leer = () => {
  const crudo = window.location.hash.replace(/^#\/?/, '');
  const [camino, consulta = ''] = crudo.split('?');
  const [pagina = ''] = camino.split('/');
  return { pagina, params: new URLSearchParams(consulta) };
};

export function useRuta() {
  const [ruta, setRuta] = useState(leer);
  useEffect(() => {
    const cambiar = () => setRuta(leer());
    window.addEventListener('hashchange', cambiar);
    return () => window.removeEventListener('hashchange', cambiar);
  }, []);
  return ruta;
}

const hashDe = (pagina = '', params) => {
  const q = params ? `?${new URLSearchParams(params)}` : '';
  return `#/${pagina}${q}`;
};

// El enlace lleva la dirección del sitio delante del «#»: es la misma página, así que el navegador
// solo cambia el hash, y el enlace funciona igual copiado o abierto en otra pestaña.
export const enlace = (pagina = '', params) => `${import.meta.env.BASE_URL}${hashDe(pagina, params)}`;

// Cambia los parámetros sin sumar una entrada al historial ni mover el scroll.
export const reemplazarParams = (pagina, params) => {
  const limpio = Object.fromEntries(Object.entries(params).filter(([, v]) => v));
  const nuevo = hashDe(pagina, Object.keys(limpio).length ? limpio : undefined);
  if (window.location.hash !== nuevo) {
    window.history.replaceState(null, '', nuevo);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
};

export const img = (archivo) => `${import.meta.env.BASE_URL}img/${archivo}`;
