import { useState } from 'react';
import { enYouTube, miniatura } from '../datos/videos.js';

const urlIframe = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;

export const tituloVideo = (v) => [v.titulo, v.autor && `(${v.autor})`].filter(Boolean).join(' ');

// Video que se carga recién al tocarlo: hasta entonces es una miniatura con un botón.
// `poster` cambia la miniatura de YouTube por una imagen propia (la acuarela de la suite).
export function Video({ video, grande = false, poster, posicion }) {
  const [activo, setActivo] = useState(false);
  const titulo = tituloVideo(video);
  return (
    <div className="video">
      {activo ? (
        <iframe
          src={urlIframe(video.id)}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video-portada" onClick={() => setActivo(true)} aria-label={`Reproducir ${titulo}`}>
          {poster ? (
            <img src={poster} alt="" loading="lazy" style={posicion ? { objectPosition: posicion } : undefined} />
          ) : (
            <img
              src={miniatura(video.id, grande ? 'maxresdefault' : 'hqdefault')}
              alt=""
              loading="lazy"
              onLoad={(e) => {
                // Si no existe la versión en alta, YouTube devuelve un cuadrito gris de 120 px.
                if (e.currentTarget.naturalWidth <= 120) e.currentTarget.src = miniatura(video.id);
              }}
            />
          )}
          <span className="video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}

// Video con su título y créditos debajo.
export function TarjetaVideo({ video, grande = false }) {
  return (
    <article className="tarjeta-video">
      <Video video={video} grande={grande} />
      <h3 className="tarjeta-video-titulo">{video.titulo}</h3>
      <p className="tarjeta-video-datos">
        {[video.autor, video.grupo, video.lugar, video.anio].filter(Boolean).join(' · ')}
      </p>
      <a className="enlace-chico" href={enYouTube(video.id)} target="_blank" rel="noreferrer">
        En YouTube <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
