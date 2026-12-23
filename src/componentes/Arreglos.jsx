import { useEffect, useRef, useState } from 'react';
import { grupos, sorteados, textoDeEleccion } from '../arreglos.js';

function Perillas() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M3 6h8M15 6h2M3 14h2M9 14h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="13" cy="6" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="14" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

// La botonera: un panel para probar las variantes del diseño sin tocar el código.
// Lo elegido se guarda en el navegador y se puede copiar como texto para mandarlo por mensaje.
export default function Arreglos({ arreglos, elegir, volverAlSorteo }) {
  const [abierto, setAbierto] = useState(false);
  const [estado, setEstado] = useState('');
  const boton = useRef(null);
  const cambiados = grupos.filter((g) => arreglos[g.id] !== sorteados[g.id]).length;

  useEffect(() => {
    if (!abierto) return undefined;
    const alTeclear = (e) => {
      if (e.key !== 'Escape') return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoDeEleccion(arreglos));
      setEstado('Copiado. Pegalo en un mensaje para Sergio.');
    } catch {
      setEstado('El navegador no dejó copiar. Sacá una captura del panel.');
    }
  };

  return (
    <>
      <button
        ref={boton}
        type="button"
        className="arreglos-boton"
        aria-expanded={abierto}
        aria-controls="arreglos"
        onClick={() => setAbierto((a) => !a)}
      >
        <Perillas />
        {cambiados ? `Arreglos (${cambiados})` : 'Arreglos'}
      </button>

      {abierto && (
        <section id="arreglos" className="arreglos" aria-labelledby="arreglos-titulo">
          <div className="arreglos__cabeza">
            <h2 id="arreglos-titulo">Arreglos</h2>
            <button type="button" className="arreglos__cerrar" aria-label="Cerrar los arreglos" onClick={() => setAbierto(false)}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="arreglos__cuerpo">
            <p className="arreglos__intro">
              Variantes del diseño para elegir con Lucas. El punto marca la opción con la que se armó el diseño; lo que
              cambies queda guardado en este navegador.
            </p>
            {grupos.map((g) => (
              <fieldset key={g.id}>
                <legend>{g.nombre}</legend>
                <div className="arreglos__opciones">
                  {g.opciones.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      className="arreglos__opcion"
                      aria-pressed={arreglos[g.id] === o.id}
                      onClick={() => {
                        elegir(g.id, o.id);
                        setEstado('');
                      }}
                    >
                      {o.id === sorteados[g.id] && <span className="arreglos__sorteo" aria-hidden="true" />}
                      {o.nombre}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="arreglos__pie">
            <div className="arreglos__acciones">
              <button type="button" className="arreglos__accion" onClick={copiar}>
                Copiar la elección
              </button>
              <button
                type="button"
                className="arreglos__accion arreglos__accion--suave"
                onClick={() => {
                  volverAlSorteo();
                  setEstado('Volvió todo a lo sorteado.');
                }}
                disabled={!cambiados}
              >
                Volver a lo sorteado
              </button>
            </div>
            <p className="arreglos__estado" role="status">
              {estado}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
