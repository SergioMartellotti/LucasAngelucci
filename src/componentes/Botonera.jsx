import { useEffect, useRef, useState } from 'react';
import { grupos, inicial, todoLoNuevo } from '../detalles.js';
import { enlace } from '../ruta.js';

// La botonera de detalles tangueros, abajo a la derecha (en el celular, un botón redondo y una hoja
// que sube desde abajo). Arriba van las ideas nuevas; lo elegido en la primera ronda queda plegado debajo.

const nuevos = grupos.filter((g) => g.ronda === 2);
const elegidos = grupos.filter((g) => g.ronda === 1);
const VISTA = 'la-botonera-vista-2';

const coincide = (consulta) => window.matchMedia(consulta).matches;
const iguales = (a, b, lista = grupos) => lista.every((g) => a[g.id] === b[g.id]);

function leerVista() {
  try {
    return localStorage.getItem(VISTA) === 'si';
  } catch {
    return false;
  }
}

// Lleva a la página del detalle, lo centra en pantalla y lo marca un momento.
function senalar({ pagina, selector }, actual) {
  const cambia = pagina !== undefined && pagina !== actual;
  if (cambia) window.location.hash = enlace(pagina);
  let vueltas = 0;
  const buscar = () => {
    const lista = !cambia || document.querySelector(`main.pagina-${pagina || 'inicio'}`);
    const elemento = lista && document.querySelector(selector);
    if (!elemento) {
      if (vueltas++ < 50) setTimeout(buscar, 60);
      return;
    }
    // Al cambiar de página el sitio vuelve arriba: se espera un momento antes de bajar al detalle.
    setTimeout(() => {
      elemento.scrollIntoView({ behavior: coincide('(prefers-reduced-motion: reduce)') ? 'auto' : 'smooth', block: 'center' });
      elemento.classList.remove('senalado');
      elemento.getBoundingClientRect(); // fuerza el recálculo para que la marca vuelva a empezar
      elemento.classList.add('senalado');
      setTimeout(() => elemento.classList.remove('senalado'), 2600);
    }, cambia ? 150 : 0);
  };
  buscar();
}

function Grupo({ grupo, valor, elegir, alSenalar }) {
  const elegida = grupo.opciones.find((o) => o.id === valor);
  return (
    <fieldset className="botonera-grupo">
      <legend>{grupo.nombre}</legend>
      <div className="botonera-opciones">
        {grupo.opciones.map((o) => (
          <label key={o.id} className="botonera-opcion">
            <input
              type="radio"
              name={`detalle-${grupo.id}`}
              value={o.id}
              checked={valor === o.id}
              onChange={() => elegir(grupo.id, o.id)}
            />
            <span>{o.nombre}</span>
          </label>
        ))}
        {grupo.donde && (
          <button type="button" className="botonera-ver" onClick={() => alSenalar(grupo.donde)}>
            Ver dónde<span className="oculto">: {grupo.nombre}</span>
          </button>
        )}
      </div>
      <p className="botonera-nota">{elegida?.nota}</p>
    </fieldset>
  );
}

export default function Botonera({ detalles, elegir, reiniciar, probarTodo, pagina }) {
  const [abierta, setAbierta] = useState(() => window.location.search.includes('detalles'));
  const [copiado, setCopiado] = useState(false);
  const [vista, setVista] = useState(leerVista);
  const boton = useRef(null);
  const cerrarBoton = useRef(null);
  const abrioElBoton = useRef(false);

  const cerrar = () => {
    setAbierta(false);
    boton.current?.focus();
  };

  const alternar = () => {
    if (abierta) {
      setAbierta(false);
      return;
    }
    abrioElBoton.current = true;
    setAbierta(true);
  };

  useEffect(() => {
    if (!abierta) return undefined;
    const alTeclear = (e) => e.key === 'Escape' && cerrar();
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierta]);

  // Al abrir con el botón, el foco pasa al panel (en el celular el botón se esconde mientras está abierto).
  useEffect(() => {
    if (abierta && abrioElBoton.current) {
      abrioElBoton.current = false;
      cerrarBoton.current?.focus();
    }
  }, [abierta]);

  // La primera vez que se abre deja de mostrar «Nuevo».
  useEffect(() => {
    if (!abierta) return;
    if (!vista) {
      setVista(true);
      try {
        localStorage.setItem(VISTA, 'si');
      } catch {
        // sin almacenamiento: vuelve a decir «Nuevo» en la próxima visita
      }
    }
  }, [abierta, vista]);

  // Si se prenden los filetes que se pintan, las guardas a la vista se vuelven a pintar para mostrarlo.
  const pintar = detalles.pintar;
  const primeraVez = useRef(true);
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    if (pintar !== 'si') return;
    document.querySelectorAll('.guarda, .remate').forEach((el) => {
      el.classList.remove('pintada');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('pintada')));
    });
  }, [pintar]);

  const alSenalar = (donde) => {
    if (coincide('(max-width: 640px)')) setAbierta(false);
    senalar(donde, pagina);
  };

  const copiar = async () => {
    const linea = (g) => `${g.nombre}: ${g.opciones.find((o) => o.id === detalles[g.id])?.nombre}`;
    const texto = [
      'Detalles elegidos para la web de Lucas Angelucci',
      '',
      'Segunda ronda',
      ...nuevos.map(linea),
      '',
      'Primera ronda',
      ...elegidos.map(linea),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  };

  const cambiados = grupos.filter((g) => detalles[g.id] !== inicial[g.id]).length;
  const cambiadosAntes = elegidos.filter((g) => detalles[g.id] !== inicial[g.id]).length;

  return (
    <div className={`botonera ${abierta ? 'esta-abierta' : ''}`}>
      {abierta && (
        <section id="botonera-panel" className="botonera-panel" aria-label="Detalles tangueros">
          <header className="botonera-cabeza">
            <div>
              <p className="botonera-titulo">Detalles tangueros</p>
              <p className="botonera-ayuda">
                Segunda ronda: ideas nuevas, todas apagadas. Prendelas de a una o probalas juntas. Lo que elegiste en la primera ya
                quedó fijo y está al final.
              </p>
            </div>
            <button ref={cerrarBoton} type="button" className="botonera-cerrar" onClick={cerrar} aria-label="Cerrar detalles">
              ×
            </button>
          </header>

          <button type="button" className="botonera-probar" onClick={probarTodo} disabled={iguales(detalles, todoLoNuevo)}>
            Probar todo lo nuevo
          </button>

          {nuevos.map((g) => (
            <Grupo key={g.id} grupo={g} valor={detalles[g.id]} elegir={elegir} alSenalar={alSenalar} />
          ))}

          <details className="botonera-ronda">
            <summary>
              Primera ronda, ya elegida
              <span className="botonera-resumen">{cambiadosAntes ? ` · ${cambiadosAntes} cambiado${cambiadosAntes > 1 ? 's' : ''}` : ''}</span>
            </summary>
            {elegidos.map((g) => (
              <Grupo key={g.id} grupo={g} valor={detalles[g.id]} elegir={elegir} alSenalar={alSenalar} />
            ))}
          </details>

          <div className="botonera-acciones">
            <button type="button" onClick={copiar}>{copiado ? 'Copiada' : 'Copiar elección'}</button>
            <button type="button" onClick={reiniciar} disabled={cambiados === 0}>Volver a lo elegido</button>
          </div>
        </section>
      )}
      <button
        ref={boton}
        type="button"
        className="botonera-boton"
        onClick={alternar}
        aria-expanded={abierta}
        aria-controls="botonera-panel"
      >
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M10 2 L16 10 L10 18 L4 10 Z" fill="currentColor" />
        </svg>
        <span className="botonera-texto">Detalles tangueros</span>
        {!vista && <span className="botonera-nuevo">Nuevo</span>}
        {cambiados > 0 && (
          <span className="botonera-cuenta">
            {cambiados}
            <span className="oculto"> cambiados</span>
          </span>
        )}
      </button>
    </div>
  );
}
