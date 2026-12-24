import Foto from '../componentes/Foto.jsx';
import { Guarda, Titulo } from '../componentes/Filete.jsx';
import { EncabezadoPagina } from '../componentes/Piezas.jsx';
import { clases } from '../datos/clases.js';
import { useTexto } from '../detalles.js';
import { enlace } from '../ruta.js';

// La información ordenada como en el rediseño (cómo son, temas y estilos, reseñas, escuelas),
// con las letras, los colores y los filetes de esta versión.
export default function Clases() {
  const t = useTexto();
  return (
    <>
      <EncabezadoPagina rotulo={clases.experiencia} titulo={t('tituloClases')}>
        <p>{clases.resumen}</p>
        <div className="botones">
          <a className="boton" href={enlace('contacto', { motivo: 'clases' })}>{t('consultarClases')}</a>
        </div>
      </EncabezadoPagina>

      <section className="seccion contenedor" aria-labelledby="como-titulo">
        <Titulo id="como-titulo">Cómo son las clases</Titulo>
        <div className="grilla-proyectos grilla-dos">
          <article className="tarjeta-proyecto sin-rotulo">
            <h3>Para quien empieza</h3>
            <p>{clases.paraQuienEmpieza}</p>
          </article>
          <article className="tarjeta-proyecto sin-rotulo">
            <h3>Para quien ya toca</h3>
            <p>{clases.paraQuienYaToca}</p>
          </article>
        </div>
        <p className="bajada clases-cierre">{clases.cierre}</p>
      </section>

      <section className="seccion contenedor clases-temas" aria-labelledby="temas-titulo">
        <Foto archivo="retrato-piano.webp" alt="Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared." ancho={600} alto={600} />
        <div>
          <Titulo id="temas-titulo">Temas y estilos</Titulo>
          <p>{clases.estilos}.</p>
          <p>{clases.lugar}.</p>
          <ul className="lista-temas">
            {clases.temas.map((tema) => <li key={tema}>{tema}</li>)}
          </ul>
        </div>
      </section>

      <Guarda className="contenedor" />

      <section className="seccion contenedor" aria-labelledby="resenas-titulo">
        <Titulo id="resenas-titulo">Reseñas en Tusclases</Titulo>
        <div className="resenas">
          {clases.resenas.map((r) => (
            <blockquote key={r.autor} className="resena">
              <p>{r.texto}</p>
              <footer>{r.autor}</footer>
            </blockquote>
          ))}
        </div>
        <a className="enlace-flecha" href={clases.tusclases} target="_blank" rel="noreferrer">Ver su perfil en Tusclases</a>
      </section>

      <section className="seccion contenedor clases-escuelas" aria-labelledby="escuelas-titulo">
        <Titulo id="escuelas-titulo">Escuelas, danza y canto</Titulo>
        <p>{clases.ademas}</p>
      </section>
    </>
  );
}
