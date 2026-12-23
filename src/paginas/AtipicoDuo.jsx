import { EncabezadoPagina, Externo, Foto } from '../componentes/Piezas.jsx';
import Video from '../componentes/Video.jsx';
import { atipico, proximas, recorrido } from '../datos/atipico.js';
import { textos } from '../datos/textos.js';
import { enlace } from '../ruta.js';

export default function AtipicoDuo() {
  const { estreno } = atipico;
  return (
    <>
      <EncabezadoPagina
        titulo="Atípico Dúo"
        bajada={atipico.lema}
        foto={{
          archivo: 'atipico-duo.webp',
          alt: 'Lucas Angelucci y Paula Di Pardo en un escenario; ella habla con un micrófono en la mano.',
          proporcion: 'r-4-3',
        }}
      >
        <div className="fila-botones">
          <a className="btn btn--primary" href={enlace('contacto', { motivo: 'duo' })}>
            {textos.contratarDuo}
          </a>
          <Externo className="btn btn--secondary" href={atipico.spotify}>
            {textos.escucharSpotify}
          </Externo>
        </div>
      </EncabezadoPagina>

      <section className="bloque" aria-labelledby="estreno-titulo">
        <div className="wrap grilla">
          <div className="c1-4 bloque__texto">
            <h2 id="estreno-titulo">«{estreno.titulo}», en video</h2>
            <p>{estreno.texto}</p>
            <p className="dato">Se estrenó en {estreno.fecha}.</p>
          </div>
          <div className="c5-8">
            <Video id={estreno.video} titulo={`«${estreno.titulo}», Atípico Dúo`} grande rotulo={textos.verVideo} />
          </div>
        </div>
      </section>

      <section className="bloque" aria-labelledby="historia-titulo">
        <div className="wrap grilla">
          <div className="c1-7">
            <h2 id="historia-titulo">Tango con flauta y piano</h2>
            <div className="texto-largo">
              {atipico.parrafos.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="c8-5 columna-lateral">
            <Foto
              archivo="atipico-bariloche.webp"
              alt="Paula y Lucas sonrientes frente a un ventanal, con el lago Nahuel Huapi de fondo."
              proporcion="r-4-5"
            />
            <div className="lateral-bloque">
              <h3>Integrantes</h3>
              <ul className="lista-redes">
                {atipico.integrantes.map((i) => (
                  <li key={i.nombre}>
                    {i.instagram ? (
                      <Externo href={i.instagram}>{i.nombre}</Externo>
                    ) : (
                      <span>{i.nombre}</span>
                    )}
                    <span className="dato">{i.rol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bloque" aria-labelledby="espectaculos-titulo">
        <div className="wrap">
          <h2 id="espectaculos-titulo">Espectáculos y talleres</h2>
          <ul className="grilla-tarjetas">
            {atipico.espectaculos.map((e) => (
              <li className="tarjeta-texto" key={e.nombre}>
                <h3>{e.nombre}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bloque" aria-labelledby="fechas-titulo">
        <div className="wrap">
          <h2 id="fechas-titulo">Fechas</h2>
          {proximas.length > 0 ? (
            <ul className="filas filas--proximas">
              {proximas.map((f) => (
                <li key={`${f.fecha}-${f.titulo}`}>
                  <span className="filas__a">{f.fecha}</span>
                  <span className="filas__b">{f.titulo}</span>
                  <span className="filas__c">{f.lugar}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="aviso-fechas">
              {textos.sinFechas}{' '}
              <Externo href={atipico.instagram}>Ver el Instagram del dúo</Externo>
            </p>
          )}
          <h3 className="subtitulo">Funciones hechas</h3>
          <ul className="filas">
            {recorrido.map((f) => (
              <li key={`${f.fecha}-${f.titulo}`}>
                <span className="filas__a">{f.fecha}</span>
                <span className="filas__b">{f.titulo}</span>
                <span className="filas__c">{f.lugar}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
