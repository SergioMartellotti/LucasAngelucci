import Foto from '../componentes/Foto.jsx';
import { Guarda, Titulo } from '../componentes/Filete.jsx';
import { EncabezadoPagina } from '../componentes/Piezas.jsx';
import { clases } from '../datos/clases.js';
import { useTexto } from '../detalles.js';
import { enlace } from '../ruta.js';

export default function Clases() {
  const t = useTexto();
  return (
    <>
      <EncabezadoPagina rotulo={clases.lugar} titulo={t('tituloClases')}>
        <p>{clases.cierre} {clases.experiencia}, con especialidad en {clases.estilos.toLowerCase()}.</p>
      </EncabezadoPagina>

      <section className="contenedor dos-columnas clases" aria-label="Cómo son las clases">
        <div className="texto">
          <Titulo>Si recién empezás</Titulo>
          <p>{clases.paraQuienEmpieza}</p>
          <Titulo>Si ya tocás</Titulo>
          <p>{clases.paraQuienYaToca}</p>
          <p>{clases.ademas}</p>
        </div>
        <div>
          <Foto archivo="retrato-piano.webp" alt="Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared." ancho={600} alto={600} />
          <ul className="etiquetas">
            {clases.temas.map((tema) => <li key={tema}>{tema}</li>)}
          </ul>
        </div>
      </section>

      <Guarda className="contenedor" />

      <section className="seccion contenedor" aria-labelledby="resenas-titulo">
        <Titulo id="resenas-titulo">Lo que dicen sus alumnos</Titulo>
        <div className="resenas">
          {clases.resenas.map((r) => (
            <blockquote key={r.autor} className="resena">
              <p>{r.texto}</p>
              <footer>{r.autor}, en Tusclases</footer>
            </blockquote>
          ))}
        </div>
        <div className="botones">
          <a className="boton" href={enlace('contacto', { motivo: 'clases' })}>{t('consultarClases')}</a>
          <a className="boton boton-borde" href={clases.tusclases} target="_blank" rel="noreferrer">Su perfil en Tusclases</a>
        </div>
      </section>
    </>
  );
}
