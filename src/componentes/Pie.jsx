import { Esquinas } from './Filete.jsx';
import { atipico } from '../datos/atipico.js';
import { correo, creditos, paginas, redes } from '../datos/sitio.js';
import { useTexto } from '../detalles.js';
import { enlace } from '../ruta.js';

// El pie del rediseño (nombre y lema, páginas en dos columnas, redes y correo, y la línea legal),
// sin el llamado con foto que tenía arriba.
export default function Pie({ actual }) {
  const t = useTexto();
  return (
    <footer className="pie">
      <div className="fuelle" aria-hidden="true" />
      <div className="pie-contenido">
        <div className="pie-marca">
          <a className="pie-nombre" href={enlace('')}>
            <span className="cabecera-anillo" aria-hidden="true" />
            Lucas Angelucci
          </a>
          <p className="pie-lema">{t('pie')}</p>
        </div>
        <nav className="pie-columna" aria-labelledby="pie-paginas">
          <h2 id="pie-paginas" className="pie-titulo">Páginas</h2>
          <ul className="pie-lista pie-lista-doble">
            {paginas.map((p) => (
              <li key={p.id || 'inicio'}>
                <a href={enlace(p.id)} aria-current={actual === p.id ? 'page' : undefined}>
                  {p.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="pie-columna">
          <h2 className="pie-titulo">Redes y correo</h2>
          <ul className="pie-lista">
            {redes.map((r) => (
              <li key={r.id}>
                <a href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>
              </li>
            ))}
            <li>
              <a href={atipico.instagram} target="_blank" rel="noreferrer">Atípico Dúo en Instagram</a>
            </li>
            <li>
              <a className="pie-correo" href={`mailto:${correo}`}>{correo}</a>
            </li>
          </ul>
        </div>
        {/* Esquineros para la opción «Pie fileteado». */}
        <Esquinas />
      </div>
      <div className="pie-legal">
        <p>© {new Date().getFullYear()} Lucas Angelucci</p>
        <p>{creditos}</p>
      </div>
    </footer>
  );
}
