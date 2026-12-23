import { useMemo, useRef } from 'react';
import Portada from '../componentes/Portada.jsx';
import Video from '../componentes/Video.jsx';
import { Externo, Foto, TarjetaDisco } from '../componentes/Piezas.jsx';
import { clasesInicio, discosInicio, duo, enunciado, grupos, suiteInicio, teatroInicio } from '../datos/inicio.js';
import { clases } from '../datos/clases.js';
import { suite } from '../datos/composicion.js';
import { discoPorId } from '../datos/discos.js';
import { proyectos, teatro } from '../datos/proyectos.js';
import { textos } from '../datos/textos.js';
import { useMomento } from '../momentos/useMomento.js';
import { enlace, img } from '../ruta.js';

// El inicio va por pantallas: cada sección ocupa una en la compu (el teatro, dos).
// Orden: portada, la obra propia, el dúo, los otros grupos, el teatro, los discos, las clases y el cierre.

function Suite() {
  return (
    <section className="seccion" id="suite" aria-labelledby="suite-titulo">
      <div className="wrap">
        <div className="cabeza">
          <h2 id="suite-titulo">{suiteInicio.titulo}</h2>
          <p className="bajada">{suiteInicio.bajada}</p>
        </div>
        <div className="grilla">
          <div className="c1-5 suite__lista">
            <ol className="movimientos" aria-label="Movimientos de la suite">
              {suite.movimientos.map((m) => (
                <li key={m.nombre}>
                  <span>{m.nombre}</span>
                  <span className="movimientos__dur">{m.duracion}</span>
                </li>
              ))}
            </ol>
            <div className="fila-botones">
              <Externo className="btn btn--secondary" href={suite.spotify}>
                {textos.escucharSpotify}
              </Externo>
            </div>
          </div>
          <div className="c6-7">
            <Video
              id={suite.video}
              titulo="«Un día en la vida», suite para piano solo"
              poster={img(suiteInicio.poster)}
              posicion="50% 42%"
              rotulo={textos.verVideo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Duo() {
  return (
    <section className="seccion" id="duo" aria-labelledby="duo-titulo">
      <div className="wrap">
        <div className="grilla duo__arriba">
          <div className="c1-5 duo__texto">
            <div className="cabeza">
              <h2 id="duo-titulo">{duo.titulo}</h2>
              <p className="bajada">{duo.bajada}</p>
            </div>
            <p>
              <a className="enlace enlace-fila" href={enlace('atipico-duo')}>
                {textos.conocerDuo}
              </a>
            </p>
          </div>
          <ol className="c6-7 hitos" aria-label="El dúo, año por año">
            {duo.hitos.map((h) => (
              <li key={h.anio}>
                <span className="hitos__anio">{h.anio}</span>
                <span>{h.texto}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="par-fotos">
          {duo.fotos.map((f) => (
            <Foto key={f.archivo} archivo={f.archivo} alt={f.alt} proporcion="r-16-10" posicion="50% 40%" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Grupos() {
  return (
    <section className="seccion" id="grupos" aria-labelledby="grupos-titulo">
      <div className="wrap grilla">
        <div className="c1-5 grupos__texto">
          <div className="cabeza">
            <h2 id="grupos-titulo">{grupos.titulo}</h2>
            <p className="bajada">{grupos.bajada}</p>
          </div>
          <ul className="lista-grupos">
            {proyectos.map((p) => (
              <li key={p.id}>
                <a href={enlace('proyectos', { p: p.id })}>
                  <span className="lista-grupos__nombre">{p.nombre}</span>
                  <span className="lista-grupos__puntos" aria-hidden="true" />
                  <span className="lista-grupos__genero">{p.genero}</span>
                </a>
              </li>
            ))}
          </ul>
          <p>
            <a className="enlace enlace-fila" href={enlace('proyectos')}>
              {textos.verProyectos}
            </a>
          </p>
        </div>
        <div className="c6-7">
          <Foto archivo={grupos.foto} alt={grupos.alt} proporcion="r-4-3" />
        </div>
      </div>
    </section>
  );
}

// Teatro: la sección se queda quieta mientras se baja y cada obra abre su texto y cambia la foto.
function Teatro({ quieto }) {
  const ref = useRef(null);
  useMomento(ref, 'pinned-chapters', { quieto });

  return (
    <section
      ref={ref}
      className="seccion-momento banda fondo-inverso"
      id="teatro"
      style={{ '--h': 2 }}
      data-moment="pinned-chapters"
      aria-labelledby="teatro-titulo"
    >
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="teatro-titulo">{teatroInicio.titulo}</h2>
          <ol className="mo-pc__steps">
            {teatro.map((t) => (
              <li className="mo-pc__step" key={t.id}>
                <h3>{t.titulo}</h3>
                <p>{`${t.rol}, ${t.anio}. ${t.texto}`}</p>
                <figure className="mo-pc__visual">
                  <img src={img(t.imagen)} alt={t.alt} loading="lazy" decoding="async" />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}

function Discos() {
  const lista = discosInicio.ids.map(discoPorId).filter(Boolean);
  return (
    <section className="seccion" id="discos" aria-labelledby="discos-titulo">
      <div className="wrap">
        <div className="cabeza cabeza--fila">
          <div>
            <h2 id="discos-titulo">{discosInicio.titulo}</h2>
            <p className="bajada">{discosInicio.bajada}</p>
          </div>
          <a className="enlace enlace-fila" href={enlace('discos')}>
            {textos.verDiscos}
          </a>
        </div>
        <ul className="fila-discos">
          {lista.map((d) => (
            <li key={d.id}>
              <TarjetaDisco disco={d} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// El texto viene de los datos; lo que va entre ** queda en <strong> y el momento lo enciende en fucsia.
const aHtml = (texto) =>
  texto.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// Cómo son las clases, en una frase grande que se enciende palabra por palabra al bajar.
function Enunciado({ quieto }) {
  const ref = useRef(null);
  const html = useMemo(() => aHtml(enunciado.texto), []);
  // El momento parte la frase en palabras: React no la maneja (va como HTML) y al desmontar se vuelve a poner entera.
  useMomento(ref, 'word-highlight', { quieto, restaurar: '.mo-wh__text' });

  return (
    <section ref={ref} className="seccion enunciado" id="como-son-las-clases" data-moment="word-highlight" aria-label={enunciado.rotulo}>
      <div className="wrap">
        <p className="rotulo">{enunciado.rotulo}</p>
        <p className="mo-wh__text" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}

function Clases() {
  const [resena] = clases.resenas;
  return (
    <section className="seccion" id="clases" aria-labelledby="clases-titulo">
      <div className="wrap grilla">
        <div className="c1-5 clases__texto">
          <div className="cabeza">
            <h2 id="clases-titulo">{clasesInicio.titulo}</h2>
            <p className="bajada">{clasesInicio.bajada}</p>
          </div>
          <div className="cita">
            <blockquote>
              <p>{resena.texto}</p>
            </blockquote>
            <p className="cita__autor">{resena.autor}, en Tusclases</p>
          </div>
          <p>
            <a className="enlace enlace-fila" href={enlace('clases')}>
              {textos.verClases}
            </a>
          </p>
        </div>
        <div className="c6-7">
          <Foto archivo={clasesInicio.foto} alt={clasesInicio.alt} proporcion="r-4-3" posicion="50% 32%" />
        </div>
      </div>
    </section>
  );
}

export default function Inicio({ quieto }) {
  // Los dos momentos se arman de nuevo si se cambia «Movimiento» en la botonera.
  const vez = quieto ? 'quieto' : 'con';
  return (
    <>
      <Portada quieto={quieto} />
      <Suite />
      <Duo />
      <Grupos />
      <Teatro key={`teatro-${vez}`} quieto={quieto} />
      <Discos />
      <Enunciado key={`enunciado-${vez}`} quieto={quieto} />
      <Clases />
    </>
  );
}
