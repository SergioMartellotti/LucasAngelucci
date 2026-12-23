import { enlace, img } from '../ruta.js';

// Piezas chicas que comparten varias páginas.

// Foto dentro de su marco: el marco fija la proporción, así la página no salta mientras carga.
export function Foto({ archivo, alt, proporcion = 'r-3-2', perezosa = true, posicion, className = '' }) {
  return (
    <div className={`foto ${proporcion} ${className}`.trim()}>
      <img
        src={img(archivo)}
        alt={alt}
        loading={perezosa ? 'lazy' : 'eager'}
        decoding="async"
        style={posicion ? { objectPosition: posicion } : undefined}
      />
    </div>
  );
}

// Enlace a otro sitio (Spotify, YouTube, Instagram): se abre en otra pestaña.
export function Externo({ href, className = 'enlace', children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

// Encabezado de las páginas interiores: el h1, una bajada y, si hay, una foto a la derecha.
export function EncabezadoPagina({ titulo, bajada, foto, children }) {
  return (
    <section className="pagina-cabeza" aria-labelledby="pagina-titulo">
      <div className="wrap grilla">
        <div className="pagina-cabeza__texto c1-7">
          <h1 id="pagina-titulo">{titulo}</h1>
          {bajada && <p className="bajada">{bajada}</p>}
          {children}
        </div>
        {foto && (
          <div className="c8-5">
            <Foto archivo={foto.archivo} alt={foto.alt} proporcion={foto.proporcion || 'r-4-5'} posicion={foto.posicion} perezosa={false} />
          </div>
        )}
      </div>
    </section>
  );
}

// Tapa de un disco. Las grabaciones sin tapa llevan una hecha con letras (no repite el título: es decorativa).
export function Tapa({ disco, perezosa = true }) {
  if (disco.tapa) {
    return (
      <img
        className="tapa"
        src={img(`discos/${disco.tapa}`)}
        alt={`Tapa de «${disco.titulo}»`}
        loading={perezosa ? 'lazy' : 'eager'}
        decoding="async"
        width="480"
        height="480"
      />
    );
  }
  return (
    <div className="tapa tapa-tipografica" aria-hidden="true">
      <span className="tapa-tipografica__titulo">{disco.titulo}</span>
      <span className="tapa-tipografica__dato">{disco.artista}</span>
    </div>
  );
}

// Tarjeta de disco del inicio: lleva a ese disco en la página de discos.
export function TarjetaDisco({ disco }) {
  return (
    <a className="card" href={enlace('discos', { d: disco.id })}>
      <div className="card__marco">
        <Tapa disco={disco} />
      </div>
      <div className="card__texto">
        <span className="card__titulo">{disco.titulo}</span>
        <span className="dato">{disco.artista}</span>
        <span className="dato">{disco.formato} de {disco.anio}</span>
      </div>
    </a>
  );
}
