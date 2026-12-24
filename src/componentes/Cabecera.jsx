import { useEffect, useRef, useState } from 'react';
import { paginas } from '../datos/sitio.js';
import { useTexto } from '../detalles.js';
import { enlace } from '../ruta.js';

// Como en el rediseño: el nombre a la izquierda, las páginas al medio y «Escribile a Lucas» a la derecha.
// Contacto no va en el menú porque es ese botón. Debajo de 1180 px las páginas pasan a una hoja.
const delMenu = paginas.filter((p) => p.id && p.id !== 'contacto');

export default function Cabecera({ actual }) {
  const t = useTexto();
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);

  useEffect(() => setAbierto(false), [actual]);

  // Con la hoja abierta la página de atrás no se mueve, y Escape la cierra.
  useEffect(() => {
    if (!abierto) return undefined;
    document.documentElement.style.overflow = 'hidden';
    const alTeclear = (e) => {
      if (e.key !== 'Escape') return;
      setAbierto(false);
      boton.current?.focus();
    };
    window.addEventListener('keydown', alTeclear);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', alTeclear);
    };
  }, [abierto]);

  const actualSi = (id) => (actual === id ? 'page' : undefined);

  return (
    <header className={`cabecera ${abierto ? 'esta-abierta' : ''}`}>
      <div className="cabecera-fila">
        <a className="cabecera-nombre" href={enlace('')} aria-current={actualSi('')}>
          <span className="cabecera-anillo" aria-hidden="true" />
          Lucas Angelucci
        </a>
        <nav className="menu" aria-label="Principal">
          <ul>
            {delMenu.map((p) => (
              <li key={p.id}>
                <a href={enlace(p.id)} aria-current={actualSi(p.id)}>
                  {p.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="cabecera-accion">
          <a className="boton cabecera-escribir" href={enlace('contacto')} aria-current={actualSi('contacto')}>
            {t('escribirLucas')}
          </a>
          <button
            ref={boton}
            type="button"
            className="cabecera-boton"
            aria-expanded={abierto}
            aria-controls="menu-hoja"
            onClick={() => setAbierto((a) => !a)}
          >
            <span className="cabecera-rayas" aria-hidden="true" />
            {abierto ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </div>
      <div className="fuelle" aria-hidden="true" />

      {abierto && (
        <nav id="menu-hoja" className="menu-hoja" aria-label="Principal">
          <ul>
            {paginas
              .filter((p) => p.id !== 'contacto')
              .map((p) => (
                <li key={p.id || 'inicio'}>
                  <a href={enlace(p.id)} aria-current={actualSi(p.id)} onClick={() => setAbierto(false)}>
                    {p.nombre}
                  </a>
                </li>
              ))}
          </ul>
          <a className="boton" href={enlace('contacto')} onClick={() => setAbierto(false)}>
            {t('escribirLucas')}
          </a>
        </nav>
      )}
    </header>
  );
}
