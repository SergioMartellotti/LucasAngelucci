import { useEffect, useRef } from 'react';
import Cabecera from './componentes/Cabecera.jsx';
import Pie from './componentes/Pie.jsx';
import Botonera from './componentes/Botonera.jsx';
import { DetallesContexto, MOSTRAR_BOTONERA, useDetallesGuardados } from './detalles.js';
import { useRuta } from './ruta.js';
import { paginas } from './datos/sitio.js';
import Inicio from './paginas/Inicio.jsx';
import Biografia from './paginas/Biografia.jsx';
import AtipicoDuo from './paginas/AtipicoDuo.jsx';
import Proyectos from './paginas/Proyectos.jsx';
import Composicion from './paginas/Composicion.jsx';
import Discos from './paginas/Discos.jsx';
import Videos from './paginas/Videos.jsx';
import Clases from './paginas/Clases.jsx';
import Contacto from './paginas/Contacto.jsx';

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
  const { detalles, elegir, reiniciar, probarTodo } = useDetallesGuardados();

  // Al cambiar de página: arriba de todo, título de la pestaña y foco en el contenido.
  useEffect(() => {
    const nombre = paginas.find((p) => p.id === actual)?.nombre;
    document.title = actual ? `${nombre} · Lucas Angelucci` : 'Lucas Angelucci · piano, composición y tango';
    if (primeraCarga.current) {
      primeraCarga.current = false;
      return;
    }
    window.scrollTo(0, 0);
    principal.current?.focus({ preventScroll: true });
  }, [actual]);

  return (
    <DetallesContexto.Provider value={detalles}>
      <a className="saltar" href="#contenido" onClick={(e) => { e.preventDefault(); principal.current?.focus(); }}>
        Ir al contenido
      </a>
      <Cabecera actual={actual} />
      <main id="contenido" ref={principal} tabIndex={-1} className={`pagina pagina-${actual || 'inicio'}`}>
        {/* Contacto se vuelve a armar si cambia el motivo (?motivo=duo) para que el formulario lo tome. */}
        <Vista key={actual === 'contacto' ? params.toString() : actual} params={params} />
      </main>
      <Pie actual={actual} />
      {MOSTRAR_BOTONERA && (
        <Botonera detalles={detalles} elegir={elegir} reiniciar={reiniciar} probarTodo={probarTodo} pagina={actual} />
      )}
    </DetallesContexto.Provider>
  );
}
