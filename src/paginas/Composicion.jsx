import { EncabezadoPagina, Externo, Foto } from '../componentes/Piezas.jsx';
import Video from '../componentes/Video.jsx';
import { arreglosPropios, obras, suite, taller } from '../datos/composicion.js';
import { textos } from '../datos/textos.js';
import { enlace, img } from '../ruta.js';

// Una fila de obra o arreglo: el título, qué es, y su video si hay.
function Fila({ item }) {
  return (
    <li>
      <span className="filas__a">{item.titulo}</span>
      <span className="filas__b">{item.detalle}</span>
      <span className="filas__c">
        {item.video && (
          <a className="enlace enlace-fila" href={enlace('videos', { v: item.video })}>
            {textos.verVideo}
          </a>
        )}
      </span>
    </li>
  );
}

export default function Composicion() {
  return (
    <>
      <EncabezadoPagina
        titulo="Composición y arreglos"
        bajada="Su primera obra para piano solo, las composiciones que firma con sus grupos y los arreglos que escribe para ellos."
      />

      <section className="bloque" aria-labelledby="suite-titulo">
        <div className="wrap grilla">
          <div className="c1-4 suite__lista">
            <div className="bloque__texto">
              <h2 id="suite-titulo">«{suite.titulo}»</h2>
              <p className="dato">
                {suite.subtitulo}, {suite.anio}
              </p>
              <p>{suite.texto}</p>
              <p>{suite.estreno}</p>
            </div>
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
          <div className="c5-8">
            <Video
              id={suite.video}
              titulo="«Un día en la vida», suite para piano solo"
              poster={img('acuarela-piano.webp')}
              posicion="50% 42%"
              rotulo={textos.verVideo}
              perezoso={false}
            />
          </div>
        </div>
      </section>

      <section className="bloque" aria-labelledby="obras-titulo">
        <div className="wrap">
          <h2 id="obras-titulo">Composiciones con sus grupos</h2>
          <ul className="filas">
            {obras.map((o) => (
              <Fila key={o.titulo} item={o} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bloque" aria-labelledby="arreglos-propios-titulo">
        <div className="wrap">
          <h2 id="arreglos-propios-titulo">Arreglos</h2>
          <ul className="filas">
            {arreglosPropios.map((a) => (
              <Fila key={a.titulo} item={a} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bloque" aria-labelledby="taller-titulo">
        <div className="wrap grilla">
          <div className="c1-6 bloque__texto">
            <h2 id="taller-titulo">Taller de Composición</h2>
            <p className="texto-largo">{taller}</p>
          </div>
          <div className="c8-5">
            <Foto
              archivo="acuarela-taller.webp"
              alt="Acuarela con dibujo a tinta de un grupo de músicos tocando en un escenario, con un guitarrista adelante."
              proporcion="r-3-4"
            />
          </div>
        </div>
      </section>
    </>
  );
}
