import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { atipico } from '../datos/atipico.js';
import { portada } from '../datos/inicio.js';
import { textos } from '../datos/textos.js';
import { enlace, img } from '../ruta.js';
import { Play } from './Video.jsx';

// La entrada se ve una sola vez por visita: al volver al inicio desde otra página, la portada ya está.
let yaEntro = false;

// Portada partida: el texto a la izquierda, arriba, y el retrato a la derecha, con el video nuevo encima.
export default function Portada({ quieto }) {
  const [entrada] = useState(() => !yaEntro && !quieto);
  const titulo = useRef(null);
  const palabras = portada.titulo.split(' ');

  // Cada palabra sube desde su máscara; las de una misma línea salen juntas y cada línea 80 ms después.
  useLayoutEffect(() => {
    yaEntro = true;
    if (!entrada || !titulo.current) return;
    let arriba = null;
    let linea = -1;
    titulo.current.querySelectorAll('.palabra').forEach((p) => {
      if (arriba === null || Math.abs(p.offsetTop - arriba) > 2) {
        linea += 1;
        arriba = p.offsetTop;
      }
      p.style.setProperty('--linea', linea);
    });
  }, [entrada]);

  const sigue = (orden) => (entrada ? { className: 'sigue', style: { '--orden': orden } } : {});

  return (
    <section className={`hero${entrada ? ' entrada' : ''}`} data-enter aria-labelledby="portada-titulo">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__palabras">
            <h1 id="portada-titulo" ref={titulo}>
              {entrada
                ? palabras.map((p, i) => (
                    <Fragment key={i}>
                      <span className="palabra">
                        <span>{p}</span>
                      </span>
                      {i < palabras.length - 1 && ' '}
                    </Fragment>
                  ))
                : portada.titulo}
            </h1>
            <p className="bajada" {...sigue(0)}>
              {portada.bajada}
            </p>
            <div {...sigue(1)}>
              <div className="fila-botones">
                <a className="btn btn--primary" href={enlace('contacto')}>
                  {textos.escribir}
                </a>
                <a className="btn btn--secondary" href={enlace('videos')}>
                  {textos.verVideos}
                </a>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <img src={img(portada.foto)} alt={portada.alt} width="900" height="1124" fetchPriority="high" decoding="async" />
            <a className={`aviso${entrada ? ' sigue' : ''}`} style={entrada ? { '--orden': 2 } : undefined} href={enlace('videos', { v: atipico.estreno.video })}>
              <span className="aviso__play" aria-hidden="true">
                <Play tamano={16} />
              </span>
              <span className="aviso__rotulo">{portada.aviso.rotulo}</span>
              <span className="aviso__titulo">{portada.aviso.titulo}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
