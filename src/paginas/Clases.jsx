import { EncabezadoPagina, Externo } from '../componentes/Piezas.jsx';
import { clases } from '../datos/clases.js';
import { textos } from '../datos/textos.js';
import { enlace } from '../ruta.js';

export default function Clases() {
  return (
    <>
      <EncabezadoPagina
        titulo="Clases de piano"
        bajada={clases.resumen}
        foto={{
          archivo: 'retrato-piano.webp',
          alt: 'Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared.',
          proporcion: 'r-1-1',
        }}
      >
        <div className="fila-botones">
          <a className="btn btn--primary" href={enlace('contacto', { motivo: 'clases' })}>
            {textos.consultarClases}
          </a>
        </div>
      </EncabezadoPagina>

      <section className="bloque" aria-labelledby="como-titulo">
        <div className="wrap">
          <h2 id="como-titulo">Cómo son las clases</h2>
          <div className="grilla-tarjetas grilla-tarjetas--dos">
            <div className="tarjeta-texto">
              <h3>Para quien empieza</h3>
              <p>{clases.paraQuienEmpieza}</p>
            </div>
            <div className="tarjeta-texto">
              <h3>Para quien ya toca</h3>
              <p>{clases.paraQuienYaToca}</p>
            </div>
          </div>
          <p className="bajada bloque__pie">{clases.cierre}</p>
        </div>
      </section>

      <section className="bloque" aria-labelledby="temas-titulo">
        <div className="wrap grilla">
          <div className="c1-5 bloque__texto">
            <h2 id="temas-titulo">Temas y estilos</h2>
            <p>{clases.estilos}.</p>
            <p>{clases.lugar}.</p>
            <p className="dato">{clases.experiencia}.</p>
          </div>
          <ul className="c7-6 lista-simple lista-simple--grande">
            {clases.temas.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bloque" aria-labelledby="resenas-titulo">
        <div className="wrap">
          <h2 id="resenas-titulo">Reseñas en Tusclases</h2>
          <div className="resenas">
            {clases.resenas.map((r) => (
              <div className="resena" key={r.autor}>
                <blockquote>
                  <p>{r.texto}</p>
                </blockquote>
                <p className="cita__autor">{r.autor}</p>
              </div>
            ))}
          </div>
          <p className="bloque__pie">
            <Externo className="enlace enlace-fila" href={clases.tusclases}>
              Ver su perfil en Tusclases
            </Externo>
          </p>
        </div>
      </section>

      <section className="bloque" aria-labelledby="escuelas-titulo">
        <div className="wrap grilla">
          <div className="c1-7">
            <h2 id="escuelas-titulo">Escuelas, danza y canto</h2>
            <p className="texto-largo">{clases.ademas}</p>
          </div>
        </div>
      </section>
    </>
  );
}
