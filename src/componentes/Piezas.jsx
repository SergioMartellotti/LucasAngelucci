import { Guarda, Titulo } from './Filete.jsx';
import { img } from '../ruta.js';

// Cabeza de las páginas interiores: rótulo chico, título y bajada.
export function EncabezadoPagina({ rotulo, titulo, children }) {
  return (
    <header className="encabezado-pagina contenedor">
      {rotulo && <p className="rotulo">{rotulo}</p>}
      <Titulo nivel={1} className="titulo-pagina">{titulo}</Titulo>
      {children && <div className="bajada">{children}</div>}
      <Guarda />
    </header>
  );
}

// Tapa de disco; las grabaciones sin tapa muestran una tapa tipográfica.
export function Tapa({ disco }) {
  if (disco.tapa) {
    return <img className="tapa" src={img(`discos/${disco.tapa}`)} alt={`Tapa de «${disco.titulo}»`} loading="lazy" width="480" height="480" />;
  }
  return (
    <span className="tapa tapa-tipografica" role="img" aria-label={`«${disco.titulo}», sin tapa`}>
      <span className="tapa-tipografica-anio">{disco.anio}</span>
      <span className="tapa-tipografica-titulo">{disco.titulo}</span>
      <span className="tapa-tipografica-artista">{disco.artista}</span>
    </span>
  );
}

export function Disco({ disco, conTemas = true }) {
  return (
    <article className="disco">
      <Tapa disco={disco} />
      <div className="disco-texto">
        <p className="disco-datos">{disco.formato} · {disco.anio}</p>
        <h3 className="disco-titulo">{disco.titulo}</h3>
        <p className="disco-artista">{disco.artista}</p>
        {disco.nota && <p className="disco-nota">{disco.nota}</p>}
        {conTemas && disco.temas && (
          <ol className="disco-temas">
            {disco.temas.map((t) => <li key={t}>{t}</li>)}
          </ol>
        )}
        <p className="disco-enlaces">
          {disco.escuchar.map((e) => (
            <a key={e.url} href={e.url} target="_blank" rel="noreferrer">
              {e.nombre} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </p>
      </div>
    </article>
  );
}
