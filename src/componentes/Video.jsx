import { useState } from 'react';
import { miniatura } from '../datos/videos.js';

const urlIframe = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;

export const tituloVideo = (v) => (v.autor ? `${v.titulo} (${v.autor})` : v.titulo);

export function Play({ tamano = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={tamano} height={tamano} aria-hidden="true">
      <path d="M8.5 5.8v12.4a.6.6 0 0 0 .9.5l9.7-6.2a.6.6 0 0 0 0-1L9.4 5.3a.6.6 0 0 0-.9.5Z" fill="currentColor" />
    </svg>
  );
}

// Video de YouTube que se carga recién al tocarlo: hasta entonces es una imagen con un botón.
// Viene de youtube-nocookie.com, así que antes de tocarlo no se manda nada a Google.
export default function Video({ id, titulo, poster, posicion, grande = false, rotulo, perezoso = true }) {
  const [activo, setActivo] = useState(false);

  if (activo) {
    return (
      <div className="video">
        <iframe
          src={urlIframe(id)}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video">
      <button type="button" className="video__portada" onClick={() => setActivo(true)} aria-label={`Reproducir ${titulo}`}>
        <img
          src={poster || miniatura(id, grande ? 'maxresdefault' : 'hqdefault')}
          alt=""
          loading={perezoso ? 'lazy' : 'eager'}
          decoding="async"
          style={posicion ? { objectPosition: posicion } : undefined}
          onLoad={(e) => {
            // Si un video no tiene miniatura en alta, YouTube devuelve un cuadrito gris de 120 px.
            if (!poster && e.currentTarget.naturalWidth <= 120) e.currentTarget.src = miniatura(id);
          }}
        />
        <span className="video__boton" aria-hidden="true">
          <span className="video__disco"><Play /></span>
          {rotulo && <span className="video__nombre">{rotulo}</span>}
        </span>
      </button>
    </div>
  );
}
