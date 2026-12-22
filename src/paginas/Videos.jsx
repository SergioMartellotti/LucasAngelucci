import { useEffect, useRef } from 'react';
import { EncabezadoPagina } from '../componentes/Piezas.jsx';
import { TarjetaVideo } from '../componentes/Video.jsx';
import { categorias, videoPorId, videos } from '../datos/videos.js';
import { useTexto } from '../detalles.js';
import { reemplazarParams } from '../ruta.js';

// ?c=atipico filtra por categoría; ?v=CÓDIGO pone ese video primero, en grande.
export default function Videos({ params }) {
  const t = useTexto();
  const categoria = categorias.some((c) => c.id === params.get('c')) ? params.get('c') : 'todos';
  const elegido = videoPorId(params.get('v'));
  const lista = videos.filter((v) => (categoria === 'todos' || v.categoria === categoria) && v.id !== elegido?.id);
  const destacado = useRef(null);

  useEffect(() => {
    if (elegido) destacado.current?.scrollIntoView({ block: 'start' });
  }, [elegido]);

  return (
    <>
      <EncabezadoPagina rotulo="Canal @lsangelucci" titulo={t('tituloVideos')}>
        <p>Tango con Atípico Dúo, obra propia, piano solo, folklore, repertorio académico y algunas zapadas con sintetizadores. Los videos cargan recién al tocarlos.</p>
      </EncabezadoPagina>

      {elegido && (
        <section ref={destacado} className="contenedor video-elegido" aria-label="Video elegido">
          <TarjetaVideo video={elegido} grande />
        </section>
      )}

      <section className="contenedor seccion" aria-label="Lista de videos">
        <div className="filtros" role="group" aria-label="Filtrar videos">
          {categorias.map((c) => (
            <button
              key={c.id}
              type="button"
              className="filtro"
              aria-pressed={categoria === c.id}
              onClick={() => reemplazarParams('videos', { c: c.id === 'todos' ? '' : c.id })}
            >
              {c.nombre}
            </button>
          ))}
        </div>
        <div className="grilla-videos">
          {lista.map((v) => <TarjetaVideo key={v.id} video={v} />)}
        </div>
      </section>
    </>
  );
}
