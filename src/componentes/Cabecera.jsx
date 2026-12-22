import { useEffect, useState } from 'react';
import { paginas } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

// Menú arriba, fijo. Debajo de 1100 px se pliega en el botón «Menú».
export default function Cabecera({ actual }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => setAbierto(false), [actual]);

  useEffect(() => {
    if (!abierto) return undefined;
    const alTeclear = (e) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  return (
    <header className={`cabecera ${abierto ? 'esta-abierta' : ''}`}>
      <div className="cabecera-fila">
        <a className="cabecera-nombre" href={enlace('')}>
          Lucas Angelucci
        </a>
        <button
          type="button"
          className="cabecera-boton"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((a) => !a)}
        >
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="menu-principal" className="menu" aria-label="Principal">
          <ul>
            {paginas
              .filter((p) => p.id)
              .map((p) => (
                <li key={p.id}>
                  <a href={enlace(p.id)} aria-current={actual === p.id ? 'page' : undefined}>
                    {p.nombre}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </div>
      <div className="fuelle" aria-hidden="true" />
    </header>
  );
}
