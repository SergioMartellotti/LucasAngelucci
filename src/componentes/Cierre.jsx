import { atipico } from '../datos/atipico.js';
import { cierre } from '../datos/inicio.js';
import { correo, paginas, redes } from '../datos/sitio.js';
import { textos } from '../datos/textos.js';
import { enlace } from '../ruta.js';
import { Marca } from './Cabecera.jsx';
import { Foto } from './Piezas.jsx';

// Cierre de todas las páginas, sobre fondo negro: el llamado a escribirle con una foto en vivo, y el pie.
// En Contacto el llamado no va (ya se está ahí), queda solo el pie.
export default function Cierre({ actual }) {
  const conLlamado = actual !== 'contacto';

  return (
    <footer
      className={`closing fondo-inverso${conLlamado ? '' : ' sin-cierre'}`}
      aria-labelledby={conLlamado ? 'cierre-titulo' : undefined}
      aria-label={conLlamado ? undefined : 'Pie de página'}
    >
      <div className="wrap">
        {conLlamado && (
          <div className="cierre">
            <div className="cierre__texto">
              <h2 id="cierre-titulo">{cierre.titulo}</h2>
              <p className="bajada">{cierre.bajada}</p>
              <div className="fila-botones">
                <a className="btn btn--primary" href={enlace('contacto')}>
                  {textos.escribir}
                </a>
              </div>
            </div>
            <Foto archivo={cierre.foto} alt={cierre.alt} proporcion="r-16-9" posicion="50% 16%" className="cierre__foto" />
          </div>
        )}

        <div className="pie">
          <div className="pie__arriba">
            <div className="pie__marca">
              <a className="marca" href={enlace('')}>
                <Marca />
              </a>
              <p>{textos.pie}</p>
            </div>
            <div className="pie__columna">
              <h3>Páginas</h3>
              <ul className="pie__lista-doble">
                {paginas.map((p) => (
                  <li key={p.id || 'inicio'}>
                    <a href={enlace(p.id)} aria-current={actual === p.id ? 'page' : undefined}>
                      {p.nombre}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pie__columna">
              <h3>Redes y correo</h3>
              <ul>
                {redes.map((r) => (
                  <li key={r.id}>
                    <a href={r.url} target="_blank" rel="noreferrer">
                      {r.nombre}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={atipico.instagram} target="_blank" rel="noreferrer">
                    Atípico Dúo en Instagram
                  </a>
                </li>
                <li>
                  <a href={`mailto:${correo}`}>{correo}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pie__legal">
            <p>© 2026 Lucas Angelucci</p>
            <p>{textos.creditos}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
