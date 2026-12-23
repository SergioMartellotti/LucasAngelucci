import { useEffect } from 'react';
import { EncabezadoPagina, Externo, Tapa } from '../componentes/Piezas.jsx';
import { discos } from '../datos/discos.js';
import { textos } from '../datos/textos.js';

const nombreEnlace = (e) => (e.nombre === 'Spotify' ? textos.escucharSpotify : textos.enYouTube);

// ?d=paseo baja hasta ese disco (las tarjetas del inicio y los enlaces de Proyectos).
export default function Discos({ params }) {
  const elegido = params.get('d');
  useEffect(() => {
    if (elegido) document.getElementById(`disco-${elegido}`)?.scrollIntoView({ block: 'start' });
  }, [elegido]);

  return (
    <>
      <EncabezadoPagina
        titulo="Discos"
        bajada="Las grabaciones en las que toca, compone o arregla, de la más nueva a la más vieja."
      />

      <section className="bloque" aria-label="Lista de discos">
        <div className="wrap">
          <ul className="discos">
            {discos.map((d, i) => (
              <li className="disco" id={`disco-${d.id}`} key={d.id}>
                <div className="disco__tapa">
                  <Tapa disco={d} perezosa={i > 1} />
                </div>
                <div className="disco__texto">
                  <h2>{d.titulo}</h2>
                  <p className="dato">
                    {d.artista}. {d.formato} de {d.anio}.
                  </p>
                  <p>{d.nota}</p>
                  {d.temas && (
                    <ol className="disco__temas" aria-label={`Temas de «${d.titulo}»`}>
                      {d.temas.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ol>
                  )}
                  <div className="enlaces">
                    {d.escuchar.map((e) => (
                      <Externo key={e.url} className="enlace enlace-fila" href={e.url}>
                        {nombreEnlace(e)}
                      </Externo>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
