import { useLayoutEffect, useRef } from 'react';
import Arreglos from './componentes/Arreglos.jsx';
import Cabecera from './componentes/Cabecera.jsx';
import Cierre from './componentes/Cierre.jsx';
import { MOSTRAR_BOTONERA, useArreglos } from './arreglos.js';
import { paginas } from './datos/sitio.js';
import { textos } from './datos/textos.js';
import { useRuta } from './ruta.js';
import AtipicoDuo from './paginas/AtipicoDuo.jsx';
import Biografia from './paginas/Biografia.jsx';
import Clases from './paginas/Clases.jsx';
import Composicion from './paginas/Composicion.jsx';
import Contacto from './paginas/Contacto.jsx';
import Discos from './paginas/Discos.jsx';
import Inicio from './paginas/Inicio.jsx';
import Proyectos from './paginas/Proyectos.jsx';
import Videos from './paginas/Videos.jsx';

const vistas = {
  '': Inicio,
  biografia: Biografia,
  'atipico-duo': AtipicoDuo,
  proyectos: Proyectos,
  composicion: Composicion,
  discos: Discos,
  videos: Videos,
  clases: Clases,
  contacto: Contacto,
};

export default function App() {
  const { pagina, params } = useRuta();
  const actual = pagina in vistas ? pagina : '';
  const Vista = vistas[actual];
  const principal = useRef(null);
  const primeraCarga = useRef(true);
  const { arreglos, elegir, volverAlSorteo } = useArreglos();
  const quieto = arreglos.movimiento === 'quieto';

  // Al cambiar de página: arriba de todo, título de la pestaña y foco en el contenido.
  // Va antes que los efectos de las páginas, así una página puede bajar hasta un disco o un video (?d=, ?v=).
  useLayoutEffect(() => {
    const nombre = paginas.find((p) => p.id === actual)?.nombre;
    document.title = actual ? `${nombre} | Lucas Angelucci` : textos.tituloInicio;
    if (primeraCarga.current) {
      primeraCarga.current = false;
      return;
    }
    window.scrollTo(0, 0);
    principal.current?.focus({ preventScroll: true });
  }, [actual]);

  // Con rutas «#/», un enlace a «#contenido» cambiaría de página: el salto se hace a mano.
  const saltar = (e) => {
    e.preventDefault();
    principal.current?.focus();
  };

  return (
    <>
      <Cabecera actual={actual} saltar={saltar} />
      <main id="contenido" ref={principal} tabIndex={-1}>
        {/* Contacto se vuelve a armar si cambia el motivo (?motivo=duo), para que el formulario lo tome. */}
        <Vista key={actual === 'contacto' ? params.toString() : actual} params={params} quieto={quieto} />
      </main>
      <Cierre actual={actual} />
      {MOSTRAR_BOTONERA && <Arreglos arreglos={arreglos} elegir={elegir} volverAlSorteo={volverAlSorteo} />}
    </>
  );
}
