import Foto from '../componentes/Foto.jsx';
import { Guarda, Titulo } from '../componentes/Filete.jsx';
import { EncabezadoPagina } from '../componentes/Piezas.jsx';
import { Video } from '../componentes/Video.jsx';
import { arreglosPropios, obras, suite, taller } from '../datos/composicion.js';
import { videoPorId } from '../datos/videos.js';
import { useTexto } from '../detalles.js';
import { enlace, img } from '../ruta.js';

function Fila({ o }) {
  return (
    <li className="fila-obra">
      <div>
        <h3>{o.titulo}</h3>
        <p>{o.detalle}</p>
      </div>
      {o.video && (
        <a className="enlace-chico" href={enlace('videos', { v: o.video })}>
          Ver el video
        </a>
      )}
    </li>
  );
}

export default function Composicion() {
  const t = useTexto();
  return (
    <>
      <EncabezadoPagina rotulo="Obra propia y arreglos" titulo="Composición">
        <p>Compone para piano solo y para sus grupos, y arregla tango, folklore y canción para distintas formaciones.</p>
      </EncabezadoPagina>

      <section className="contenedor suite suite-pagina" aria-labelledby="suite-titulo">
        <img className="suite-tapa" src={img(suite.tapa)} alt="Tapa de «Un día en la vida»: acuarela de un pianista inclinado sobre el teclado." width="480" height="480" />
        <div className="suite-texto">
          <p className="rotulo">{suite.subtitulo} · {suite.anio}</p>
          <Titulo id="suite-titulo">{suite.titulo}</Titulo>
          <p>{suite.texto} {suite.estreno}</p>
          <ol className="movimientos">
            {suite.movimientos.map((m, i) => (
              <li key={m.nombre}>
                <span className="movimiento-numero">{['I', 'II', 'III'][i]}</span>
                <span className="movimiento-nombre">{m.nombre}</span>
                <span className="movimiento-duracion">{m.duracion}</span>
              </li>
            ))}
          </ol>
          <a className="boton" href={suite.spotify} target="_blank" rel="noreferrer">{t('escuchar')} en Spotify</a>
        </div>
      </section>

      <section className="seccion contenedor" aria-label="Video de la suite">
        <div className="video-centrado">
          <Video video={videoPorId(suite.video)} grande />
        </div>
      </section>

      <Guarda className="contenedor" />

      <section className="seccion contenedor dos-columnas" aria-label="Obras y arreglos">
        <div>
          <Titulo>Otras composiciones</Titulo>
          <ul className="lista-obras">{obras.map((o) => <Fila key={o.titulo} o={o} />)}</ul>
        </div>
        <div>
          <Titulo>Arreglos</Titulo>
          <ul className="lista-obras">{arreglosPropios.map((o) => <Fila key={o.titulo} o={o} />)}</ul>
        </div>
      </section>

      <section className="seccion contenedor taller" aria-labelledby="taller-titulo">
        <Foto
          archivo="acuarela-taller.webp"
          alt="Acuarela en tonos pastel de un grupo de músicos tocando, dibujados con línea suelta."
          ancho={800}
          alto={1066}
        />
        <div>
          <Titulo id="taller-titulo">Taller de Composición</Titulo>
          <p>{taller}</p>
        </div>
      </section>
    </>
  );
}
