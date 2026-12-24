import Foto from '../componentes/Foto.jsx';
import { Guarda, Titulo } from '../componentes/Filete.jsx';
import { EncabezadoPagina, Tapa } from '../componentes/Piezas.jsx';
import { Video } from '../componentes/Video.jsx';
import { discoPorId } from '../datos/discos.js';
import { proyectos, teatro } from '../datos/proyectos.js';
import { videoPorId } from '../datos/videos.js';
import { enlace, img } from '../ruta.js';

function Proyecto({ p }) {
  const disco = p.disco && discoPorId(p.disco);
  const video = p.video && videoPorId(p.video);
  return (
    <article className="proyecto" id={p.id}>
      <div className="proyecto-texto">
        <p className="rotulo">{p.genero}</p>
        <h2 className="proyecto-nombre">{p.nombre}</h2>
        <p>{p.texto}</p>
        {p.enlaces && (
          <p className="disco-enlaces">
            {p.enlaces.map((e) => (
              <a key={e.url} href={e.url} target="_blank" rel="noreferrer">
                {e.nombre} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </p>
        )}
      </div>
      {/* Como en el rediseño: primero el video, después la foto y si no, la tapa del disco, a media página. */}
      <div className="proyecto-medio">
        {video && <Video video={video} />}
        {!video && p.foto && <Foto archivo={p.foto} alt={p.alt} />}
        {!video && !p.foto && disco && (
          <a className="proyecto-disco" href={enlace('discos')}>
            <Tapa disco={disco} />
            <span>«{disco.titulo}», {disco.anio}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Proyectos() {
  return (
    <>
      <EncabezadoPagina rotulo="Grupos, dúos y escena" titulo="Proyectos">
        <p>
          Además de <a href={enlace('atipico-duo')}>Atípico Dúo</a>, Lucas toca en grupos de tango contemporáneo, folklore y rock, hace música de cámara, acompaña danza y canto, y pone música en escena.
        </p>
      </EncabezadoPagina>

      <div className="contenedor lista-proyectos">
        {proyectos.map((p) => <Proyecto key={p.id} p={p} />)}
      </div>

      <Guarda className="contenedor" />

      {/* Música para teatro en una banda gris oscura, como en el rediseño. */}
      <section className="banda-teatro" aria-labelledby="teatro-titulo">
        <div className="contenedor">
          <Titulo id="teatro-titulo">Música para teatro</Titulo>
          <div className="grilla-teatro">
            {teatro.map((o) => (
              <article key={o.id} className="obra">
                <img src={img(o.imagen)} alt={o.alt} loading="lazy" />
                <p className="rotulo">{o.anio} · {o.rol}</p>
                <h3>{o.titulo}</h3>
                <p>{o.texto}</p>
                <a className="enlace-chico" href={o.url} target="_blank" rel="noreferrer">
                  Ver la obra en Alternativa Teatral <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion contenedor acompanamiento" aria-labelledby="acompanamiento-titulo">
        <Titulo id="acompanamiento-titulo">Acompañamiento</Titulo>
        <p>
          Acompaña al piano clases de danza —tango y clásica— en escuelas de la Ciudad, y a estudiantes de canto de Loris Carall y Leti Sahagún. También canta y dirige en un coro.
        </p>
      </section>
    </>
  );
}
