import { useEffect, useRef } from 'react';
import { EncabezadoPagina, Externo } from '../componentes/Piezas.jsx';
import Video, { tituloVideo } from '../componentes/Video.jsx';
import { categorias, enYouTube, videoPorId, videos } from '../datos/videos.js';
import { textos } from '../datos/textos.js';
import { reemplazarParams } from '../ruta.js';

// Debajo del título: quién compuso la obra, y con quién o dónde se tocó.
function Datos({ video }) {
  const con = [video.grupo, video.lugar, video.anio].filter(Boolean).join(', ');
  return (
    <>
      {video.autor && <p className="dato">{video.autor}</p>}
      {con && <p className="dato">{con}</p>}
    </>
  );
}

// ?c=atipico filtra por categoría; ?v=CÓDIGO pone ese video primero, en grande.
export default function Videos({ params }) {
  const categoria = categorias.some((c) => c.id === params.get('c')) ? params.get('c') : 'todos';
  const elegido = videoPorId(params.get('v'));
  const lista = videos.filter((v) => (categoria === 'todos' || v.categoria === categoria) && v.id !== elegido?.id);
  const destacado = useRef(null);

  useEffect(() => {
    if (elegido) destacado.current?.scrollIntoView({ block: 'start' });
  }, [elegido]);

  return (
    <>
      <EncabezadoPagina
        titulo="Videos"
        bajada="Tango con Atípico Dúo, obra propia, piano solo, folklore, repertorio académico y algunas zapadas con sintetizadores. Cada video carga recién cuando lo tocás."
      />

      {elegido && (
        <section ref={destacado} className="bloque video-elegido" aria-labelledby="video-elegido-titulo">
          <div className="wrap grilla">
            <div className="c1-4 bloque__texto">
              <h2 id="video-elegido-titulo">{elegido.titulo}</h2>
              <Datos video={elegido} />
              <p>
                <Externo className="enlace enlace-fila" href={enYouTube(elegido.id)}>
                  {textos.enYouTube}
                </Externo>
              </p>
            </div>
            <div className="c5-8">
              <Video id={elegido.id} titulo={tituloVideo(elegido)} grande perezoso={false} rotulo={textos.verVideo} />
            </div>
          </div>
        </section>
      )}

      <section className="bloque" aria-labelledby="lista-videos-titulo">
        <div className="wrap">
          <h2 id="lista-videos-titulo" className="oculto">
            Todos los videos
          </h2>
          <div className="filtros" role="group" aria-label="Filtrar los videos">
            {categorias.map((c) => (
              <button
                key={c.id}
                type="button"
                className="filtro"
                aria-pressed={categoria === c.id}
                onClick={() => reemplazarParams('videos', { c: c.id === 'todos' ? '' : c.id })}
              >
                {c.nombre}
              </button>
            ))}
          </div>
          <ul className="grilla-videos">
            {lista.map((v) => (
              <li className="tarjeta-video" key={v.id}>
                <Video id={v.id} titulo={tituloVideo(v)} />
                <h3>{v.titulo}</h3>
                <Datos video={v} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
