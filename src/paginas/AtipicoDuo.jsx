import Foto from '../componentes/Foto.jsx';
import { Guarda, Remate, Titulo } from '../componentes/Filete.jsx';
import { Disco, EncabezadoPagina } from '../componentes/Piezas.jsx';
import { TarjetaVideo, Video } from '../componentes/Video.jsx';
import { atipico, proximas, recorrido } from '../datos/atipico.js';
import { discoPorId } from '../datos/discos.js';
import { videoPorId, videos } from '../datos/videos.js';
import { useTexto } from '../detalles.js';
import { enlace } from '../ruta.js';

export default function AtipicoDuo() {
  const t = useTexto();
  const delDuo = videos.filter((v) => v.categoria === 'atipico' && v.id !== 'RYgQ4o_DQvo').slice(0, 6);
  return (
    <>
      <EncabezadoPagina rotulo="Tango · flauta, voz y piano" titulo="Atípico Dúo">
        <p>{atipico.lema}</p>
      </EncabezadoPagina>

      <section className="contenedor duo-pagina">
        <div className="texto">
          {atipico.parrafos.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <Remate />
          <ul className="integrantes">
            {atipico.integrantes.map((i) => (
              <li key={i.nombre}>
                <strong>{i.nombre}</strong> <span>{i.rol}</span>
              </li>
            ))}
          </ul>
          <div className="botones">
            <a className="boton" href={enlace('contacto', { motivo: 'duo' })}>{t('contratar')}</a>
            <a className="boton boton-borde" href={atipico.instagram} target="_blank" rel="noreferrer">Instagram del dúo</a>
            <a className="boton boton-borde" href={atipico.spotify} target="_blank" rel="noreferrer">Spotify</a>
          </div>
        </div>
        <div className="duo-fotos">
          <Foto archivo="atipico-duo.webp" alt="Lucas Angelucci y Paula Di Pardo, ella con un micrófono, sobre un escenario con luz violeta." ancho={900} alto={680} lazy={false} />
          <Foto archivo="atipico-bariloche.webp" alt="Selfie de Paula y Lucas frente a un ventanal, con el lago Nahuel Huapi de fondo." ancho={800} alto={874} epigrafe="En Bariloche, 2026." />
        </div>
      </section>

      <section className="seccion contenedor ahora" aria-labelledby="fernet-titulo">
        <div className="ahora-texto">
          <p className="rotulo">Estreno · diciembre de 2026</p>
          <Titulo id="fernet-titulo">Flor de Fernet</Titulo>
          <p>Música de Virgilio Expósito y letra de Pauli Di Pardo. Grabado en Giuffra, San Telmo.</p>
        </div>
        <Video video={videoPorId('RYgQ4o_DQvo')} grande />
      </section>

      <Guarda className="contenedor" />

      <section className="seccion contenedor" aria-labelledby="espectaculos-titulo">
        <Titulo id="espectaculos-titulo">Espectáculos</Titulo>
        <div className="grilla-proyectos">
          {atipico.espectaculos.map((e) => (
            <article key={e.nombre} className="tarjeta-proyecto sin-rotulo">
              <h3>{e.nombre}</h3>
              <p>{e.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="seccion contenedor dos-columnas" aria-label="Fechas y disco">
        <div>
          <Titulo>{t('tituloRecorrido')}</Titulo>
          {proximas.length === 0 && <p className="aviso">{t('sinFechas')}</p>}
          <ol className="recorrido">
            {recorrido.map((r) => (
              <li key={r.fecha + r.titulo}>
                <span className="recorrido-fecha">{r.fecha}</span>
                <strong>{r.titulo}</strong>
                <span>{r.lugar}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Titulo>Disco</Titulo>
          <Disco disco={discoPorId('atipico-duo')} />
        </div>
      </section>

      <section className="seccion contenedor" aria-labelledby="videos-duo-titulo">
        <Titulo id="videos-duo-titulo">{t('tituloVideos')}</Titulo>
        <div className="grilla-videos">
          {delDuo.map((v) => <TarjetaVideo key={v.id} video={v} />)}
        </div>
        <a className="enlace-flecha" href={enlace('videos', { c: 'atipico' })}>{t('verTodosVideos')}</a>
      </section>
    </>
  );
}
