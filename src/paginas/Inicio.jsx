import Foto from '../componentes/Foto.jsx';
import { Esquinas, Guarda, Titulo } from '../componentes/Filete.jsx';
import { Tapa } from '../componentes/Piezas.jsx';
import { Video } from '../componentes/Video.jsx';
import { atipico } from '../datos/atipico.js';
import { clases } from '../datos/clases.js';
import { suite } from '../datos/composicion.js';
import { discoPorId } from '../datos/discos.js';
import { clasesInicio, discosInicio, enunciado, suiteInicio } from '../datos/inicio.js';
import { proyectos, teatro } from '../datos/proyectos.js';
import { oficios, presentacion } from '../datos/sitio.js';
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
          <p className="duo-con">{atipico.conQuien}</p>
          <ul className="duo-logros">
            {atipico.logros.map((l) => <li key={l}>{l}</li>)}
          </ul>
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

// Como en el rediseño: los movimientos y Spotify a la izquierda, el video con la acuarela de tapa a la derecha.
function Suite() {
  const t = useTexto();
  return (
    <section className="seccion contenedor suite-inicio" aria-labelledby="suite-titulo">
      <div className="suite-inicio-cabeza">
        <p className="rotulo">Obra propia · {suite.anio}</p>
        <Titulo id="suite-titulo">{suiteInicio.titulo}</Titulo>
        <p className="bajada">{suiteInicio.bajada}</p>
      </div>
      <div className="suite-inicio-cuerpo">
        <div className="suite-inicio-lista">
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
        <Video video={videoPorId(suite.video)} poster={img(suiteInicio.poster)} posicion="50% 42%" />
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

// Como en el rediseño: el título con el enlace a la derecha y cuatro tarjetas (dos por fila en el celular).
function Discos() {
  const t = useTexto();
  const lista = discosInicio.ids.map(discoPorId).filter(Boolean);
  return (
    <section className="seccion contenedor" aria-labelledby="discos-titulo">
      <div className="cabeza-fila">
        <div>
          <Titulo id="discos-titulo">{t('tituloDiscos')}</Titulo>
          <p className="bajada">{discosInicio.bajada}</p>
        </div>
        <a className="enlace-flecha" href={enlace('discos')}>{t('verDiscos')}</a>
      </div>
      <ul className="tarjetas-discos">
        {lista.map((d) => (
          <li key={d.id}>
            <a className="tarjeta-disco" href={enlace('discos')}>
              <Tapa disco={d} />
              <span className="tarjeta-disco-titulo">{d.titulo}</span>
              <span className="tarjeta-disco-datos">{d.artista}</span>
              <span className="tarjeta-disco-datos">{d.formato} de {d.anio}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Los textos del rediseño: la frase de cómo son las clases, y al lado de la foto el lugar, los estilos y una reseña.
function Clases() {
  const t = useTexto();
  const [resena] = clases.resenas;
  return (
    <section className="seccion contenedor clases-inicio" aria-labelledby="clases-titulo">
      <div className="enunciado">
        <p className="rotulo">{enunciado.rotulo}</p>
        <p className="enunciado-texto">{enunciado.texto}</p>
      </div>
      <div className="clases-inicio-cuerpo">
        <Foto archivo="retrato-piano.webp" alt="Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared." className="clases-foto" ancho={600} alto={600} />
        <div>
          <Titulo id="clases-titulo">{clasesInicio.titulo}</Titulo>
          <p className="bajada">{clasesInicio.bajada}</p>
          <figure className="cita">
            <blockquote>
              <p>{resena.texto}</p>
            </blockquote>
            <figcaption>{resena.autor}, en Tusclases</figcaption>
          </figure>
          <a className="enlace-flecha" href={enlace('clases')}>{t('verClases')}</a>
        </div>
      </div>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Portada />
      <Guarda className="contenedor" />
      <Suite />
      <Duo />
      <Proyectos />
      <Discos />
      <Guarda className="contenedor" />
      <Clases />
    </>
  );
}
