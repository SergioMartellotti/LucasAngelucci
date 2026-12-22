import { Esquinas } from './Filete.jsx';
import { correo, paginas, redes } from '../datos/sitio.js';
import { useTexto } from '../detalles.js';
import { enlace } from '../ruta.js';

export default function Pie() {
  const t = useTexto();
  return (
    <footer className="pie">
      <div className="fuelle" aria-hidden="true" />
      <div className="pie-contenido">
        <div>
          <p className="pie-nombre">Lucas Angelucci</p>
          <p className="pie-lema">{t('pie')}</p>
          <a className="pie-correo" href={`mailto:${correo}`}>{correo}</a>
        </div>
        <nav aria-label="Secciones">
          <ul className="pie-lista">
            {paginas.filter((p) => p.id).map((p) => (
              <li key={p.id}><a href={enlace(p.id)}>{p.nombre}</a></li>
            ))}
          </ul>
        </nav>
        <ul className="pie-lista">
          {redes.map((r) => (
            <li key={r.id}>
              <a href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>
            </li>
          ))}
          <li><a href="https://www.instagram.com/atipicoduo/" target="_blank" rel="noreferrer">Atípico Dúo</a></li>
        </ul>
        {/* Esquineros para la opción «Pie fileteado». */}
        <Esquinas />
      </div>
      <p className="pie-legal">© {new Date().getFullYear()} Lucas Angelucci</p>
    </footer>
  );
}
