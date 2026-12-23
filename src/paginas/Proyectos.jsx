import { useEffect } from 'react';
import { EncabezadoPagina, Externo, Foto, Tapa } from '../componentes/Piezas.jsx';
import Video from '../componentes/Video.jsx';
import { discoPorId } from '../datos/discos.js';
import { arreglos, proyectos, teatro } from '../datos/proyectos.js';
import { textos } from '../datos/textos.js';
import { enlace, img } from '../ruta.js';

// Lo que se ve al lado de cada grupo: su video, su foto o la tapa de su disco, en ese orden.
function mediaDe(proyecto, disco) {
  if (proyecto.video) return <Video id={proyecto.video} titulo={`${proyecto.nombre} en video`} />;
  if (proyecto.foto) return <Foto archivo={proyecto.foto} alt={proyecto.alt} proporcion="r-3-2" />;
  if (disco?.tapa) {
    return (
      <div className="proyecto__tapa">
        <Tapa disco={disco} />
      </div>
    );
  }
  return null;
}

function Proyecto({ proyecto }) {
  const disco = proyecto.disco ? discoPorId(proyecto.disco) : null;
  const media = mediaDe(proyecto, disco);
  return (
    <article className={`proyecto${media ? '' : ' proyecto--solo'}`} id={`proyecto-${proyecto.id}`} aria-labelledby={`proyecto-${proyecto.id}-titulo`}>
      <div className="proyecto__texto">
        <h2 id={`proyecto-${proyecto.id}-titulo`}>{proyecto.nombre}</h2>
        <p className="dato">{proyecto.genero}</p>
        <p>{proyecto.texto}</p>
        <div className="enlaces">
          {disco && (
            <a className="enlace enlace-fila" href={enlace('discos', { d: disco.id })}>
              Ver «{disco.titulo}» en Discos
            </a>
          )}
          {proyecto.enlaces?.map((e) => (
            <Externo key={e.url} className="enlace enlace-fila" href={e.url}>
              {e.nombre}
            </Externo>
          ))}
        </div>
      </div>
      {media && <div className="proyecto__media">{media}</div>}
    </article>
  );
}

// ?p=umbrales baja hasta ese grupo (los enlaces de la lista del inicio).
export default function Proyectos({ params }) {
  const elegido = params.get('p');
  useEffect(() => {
    if (elegido) document.getElementById(`proyecto-${elegido}`)?.scrollIntoView({ block: 'start' });
  }, [elegido]);

  return (
    <>
      <EncabezadoPagina
        titulo="Grupos y proyectos"
        bajada="Además de Atípico Dúo, Lucas toca en grupos de tango contemporáneo, folklore, canción, rock y música de cámara, y hace música en vivo para teatro."
      >
        <p>
          <a className="enlace enlace-fila" href={enlace('atipico-duo')}>
            {textos.conocerDuo}
          </a>
        </p>
      </EncabezadoPagina>

      <section className="bloque bloque--proyectos" aria-label="Grupos">
        <div className="wrap">
          {proyectos.map((p) => (
            <Proyecto key={p.id} proyecto={p} />
          ))}
        </div>
      </section>

      <section className="bloque bloque--banda banda fondo-inverso" id="proyecto-teatro" aria-labelledby="teatro-titulo">
        <div className="wrap">
          <h2 id="teatro-titulo">Música para teatro</h2>
          <ul className="obras">
            {teatro.map((t) => (
              <li className="obra" key={t.id}>
                <div className="foto r-3-2">
                  <img src={img(t.imagen)} alt={t.alt} loading="lazy" decoding="async" />
                </div>
                <h3>{t.titulo}</h3>
                <p className="dato">
                  {t.rol}, {t.anio}
                </p>
                <p>{t.texto}</p>
                <p>
                  <Externo className="enlace enlace-fila" href={t.url}>
                    Ver la obra en Alternativa Teatral
                  </Externo>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bloque" aria-labelledby="arreglos-titulo">
        <div className="wrap grilla">
          <div className="c1-5">
            <h2 id="arreglos-titulo">Arreglos para otros</h2>
            <p className="bajada">Escribe arreglos para conciertos de otros géneros y para obras de teatro.</p>
          </div>
          <ul className="c7-6 lista-simple lista-simple--grande">
            {arreglos.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
