import { useEffect, useRef, useState } from 'react';
import { paginas } from '../datos/sitio.js';
import { textos } from '../datos/textos.js';
import { enlace } from '../ruta.js';

// Las páginas del menú: Inicio va en el nombre y Contacto en el botón de la derecha.
const delMenu = paginas.filter((p) => p.id && p.id !== 'contacto');

export function Marca() {
  return (
    <>
      <span className="marca__anillo" aria-hidden="true" />
      Lucas Angelucci
    </>
  );
}

export default function Cabecera({ actual, saltar }) {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef(null);

  // Con el menú abierto la página de atrás no se mueve, y Escape lo cierra.
  useEffect(() => {
    if (!abierto) return undefined;
    document.documentElement.style.overflow = 'hidden';
    const alTeclear = (e) => {
      if (e.key !== 'Escape') return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener('keydown', alTeclear);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', alTeclear);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);
  const actualSi = (id) => (actual === id ? 'page' : undefined);

  return (
    <header className="nav">
      <div className="wrap">
        <a className="skip-link" href="#contenido" onClick={saltar}>
          {textos.irAlContenido}
        </a>
        <a className="marca" href={enlace('')} aria-current={actualSi('')} onClick={cerrar}>
          <Marca />
        </a>
        <nav className="nav__paginas" aria-label="Páginas">
          {delMenu.map((p) => (
            <a key={p.id} href={enlace(p.id)} aria-current={actualSi(p.id)}>
              {p.nombre}
            </a>
          ))}
        </nav>
        <div className="nav__accion">
          <a className="btn btn--primary" href={enlace('contacto')} aria-current={actualSi('contacto')}>
            {textos.escribir}
          </a>
          <button
            ref={boton}
            type="button"
            className="nav__toggle"
            aria-expanded={abierto}
            aria-controls="menu-hoja"
            onClick={() => setAbierto((a) => !a)}
          >
            <span className="nav__toggle-raya" aria-hidden="true" />
            {abierto ? textos.cerrarMenu : textos.menu}
          </button>
        </div>
      </div>

      {abierto && (
        <nav id="menu-hoja" className="menu-hoja" aria-label="Páginas">
          <div className="wrap">
            <ul>
              {paginas.filter((p) => p.id !== 'contacto').map((p) => (
                <li key={p.id}>
                  <a href={enlace(p.id)} aria-current={actualSi(p.id)} onClick={cerrar}>
                    {p.nombre}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn--primary" href={enlace('contacto')} onClick={cerrar}>
              {textos.escribir}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
