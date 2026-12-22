import Foto from '../componentes/Foto.jsx';
import { Esquinas, Guarda, Titulo } from '../componentes/Filete.jsx';
import { Tapa } from '../componentes/Piezas.jsx';
import { Video } from '../componentes/Video.jsx';
import { atipico } from '../datos/atipico.js';
import { clases } from '../datos/clases.js';
import { suite } from '../datos/composicion.js';
import { discos } from '../datos/discos.js';
import { proyectos, teatro } from '../datos/proyectos.js';
import { contacto, correo, oficios, presentacion } from '../datos/sitio.js';
import { videoPorId } from '../datos/videos.js';
import { useTexto } from '../detalles.js';
import { enlace, img } from '../ruta.js';

// La portada sigue la idea de la tapa de una partitura de tango: retrato enmarcado,
// el nombre en letra grande y una línea de oficios, sobre papel.
function Portada() {
  const t = useTexto();
  return (
    <section className="portada contenedor" aria-labelledby="portada-nombre">
      <Foto
        archivo="retrato-puerta.webp"
        alt="Lucas Angelucci de traje negro, delante de un portón antiguo de madera con tachas de hierro."
        portada
        lazy={false}
        ancho={900}
        alto={1124}
        className="portada-foto"
      />
      <div className="portada-texto">
        <p className="rotulo portada-oficios">
          <span>{oficios.join(' · ')}</span>
        </p>
        <div className="cartel">
          <h1 id="portada-nombre" className="portada-nombre">
            <span>Lucas</span> <span className="portada-apellido">Angelucci</span>
          </h1>
          <Esquinas />
        </div>
        <p className="portada-presentacion">{presentacion}</p>
        <div className="botones">
          <a className="boton" href={enlace('atipico-duo')}>{t('conocerDuo')}</a>
          <a className="boton boton-borde" href={enlace('composicion')}>{t('escuchar')} «Un día en la vida»</a>
        </div>
      </div>
    </section>
  );
}

// El dúo y su último estreno van juntos en la banda oscura: un solo bloque después de la portada.
function Duo() {
  const t = useTexto();
  const { estreno } = atipico;
  return (
    <section className="banda banda-oscura" aria-labelledby="duo-titulo">
      <div className="contenedor duo">
        <figure className="duo-video">
          <Video video={videoPorId(estreno.video)} grande />
          <figcaption>
            «{estreno.titulo}», estreno de {estreno.fecha}.
          </figcaption>
        </figure>
        <div className="duo-texto">
          <p className="rotulo">El dúo</p>
          <Titulo id="duo-titulo">{atipico.nombre}</Titulo>
          <p className="duo-lema">{atipico.lema}</p>
          <p>{atipico.resumen}</p>
          <p className="duo-estreno">
            <strong>{t('tituloAhora')}: «{estreno.titulo}».</strong> {estreno.texto}
          </p>
          <div className="botones">
            <a className="boton boton-claro" href={enlace('atipico-duo')}>{t('conocerDuo')}</a>
            <a className="boton boton-borde-claro" href={enlace('contacto', { motivo: 'duo' })}>{t('contratar')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Suite() {
  const t = useTexto();
  return (
    <section className="seccion contenedor suite" aria-labelledby="suite-titulo">
      <img className="suite-tapa" src={img(suite.tapa)} alt="Tapa de «Un día en la vida»: acuarela de un pianista inclinado sobre el teclado." loading="lazy" width="480" height="480" />
      <div className="suite-texto">
        <p className="rotulo">Obra propia · {suite.anio}</p>
        <Titulo id="suite-titulo">{suite.titulo}</Titulo>
        <p className="suite-subtitulo">{suite.subtitulo}</p>
        <p>{suite.texto}</p>
        <ol className="movimientos">
          {suite.movimientos.map((m, i) => (
            <li key={m.nombre}>
              <span className="movimiento-numero">{['I', 'II', 'III'][i]}</span>
              <span className="movimiento-nombre">{m.nombre}</span>
              <span className="movimiento-duracion">{m.duracion}</span>
            </li>
          ))}
        </ol>
        <div className="botones">
          <a className="boton" href={suite.spotify} target="_blank" rel="noreferrer">{t('escuchar')} en Spotify</a>
          <a className="boton boton-borde" href={enlace('composicion')}>Composición y arreglos</a>
        </div>
      </div>
    </section>
  );
}

// Tres grupos y una tarjeta de teatro. En el celular la de teatro no se muestra, para acortar.
function Proyectos() {
  const t = useTexto();
  const elegidos = proyectos.slice(0, 3);
  return (
    <section className="seccion contenedor" aria-labelledby="proyectos-titulo">
      <Titulo id="proyectos-titulo">{t('tituloProyectos')}</Titulo>
      <div className="grilla-proyectos">
        {elegidos.map((p) => (
          <a key={p.id} className="tarjeta-proyecto" href={`${enlace('proyectos')}`}>
            <p className="rotulo">{p.genero}</p>
            <h3>{p.nombre}</h3>
            <p>{p.texto.split('. ')[0]}.</p>
          </a>
        ))}
        <a className="tarjeta-proyecto tarjeta-teatro" href={enlace('proyectos')}>
          <p className="rotulo">Teatro</p>
          <h3>Música en escena</h3>
          <p>{teatro.map((o) => `«${o.titulo}»`).join(', ')}.</p>
        </a>
      </div>
      <a className="enlace-flecha" href={enlace('proyectos')}>{t('verProyectos')}</a>
    </section>
  );
}

// Seis tapas; en el celular, cuatro en dos filas.
function Discos() {
  const t = useTexto();
  const conTapa = discos.filter((d) => d.tapa).slice(0, 6);
  return (
    <section className="seccion contenedor" aria-labelledby="discos-titulo">
      <Titulo id="discos-titulo">{t('tituloDiscos')}</Titulo>
      <ul className="tira-tapas">
        {conTapa.map((d) => (
          <li key={d.id}>
            <a href={enlace('discos')}>
              <Tapa disco={d} />
              <span className="tira-titulo">{d.titulo}</span>
              <span className="tira-datos">{d.artista} · {d.anio}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="enlace-flecha" href={enlace('discos')}>{t('verDiscos')}</a>
    </section>
  );
}

// Las clases llevan a su página; el único llamado a escribir es el contacto que sigue.
function Clases() {
  const t = useTexto();
  return (
    <section className="seccion contenedor clases-inicio" aria-labelledby="clases-titulo">
      <Foto archivo="retrato-piano.webp" alt="Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared." className="clases-foto" ancho={600} alto={600} />
      <div>
        <p className="rotulo">{clases.experiencia}</p>
        <Titulo id="clases-titulo">{t('tituloClases')}</Titulo>
        <p>{clases.resumen}</p>
        <a className="enlace-flecha" href={enlace('clases')}>{t('verClases')}</a>
      </div>
    </section>
  );
}

function Contacto() {
  const t = useTexto();
  return (
    <section className="seccion contenedor contacto-inicio" aria-labelledby="contacto-titulo">
      <div className="contacto-cartel">
        <p className="rotulo">{contacto.rotulo}</p>
        <Titulo id="contacto-titulo">{t('tituloContacto')}</Titulo>
        <p>{contacto.texto}</p>
        <a className="contacto-correo" href={`mailto:${correo}`}>{correo}</a>
        <div className="botones">
          <a className="boton" href={enlace('contacto')}>{t('escribir')}</a>
        </div>
        <Esquinas />
      </div>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Portada />
      <Guarda className="contenedor" />
      <Duo />
      <Suite />
      <Guarda className="contenedor" />
      <Proyectos />
      <Discos />
      <Guarda className="contenedor" />
      <Clases />
      <Contacto />
    </>
  );
}
