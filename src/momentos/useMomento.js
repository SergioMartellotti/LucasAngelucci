import { useEffect } from 'react';

// Los momentos son archivos de taste-skill copiados sin cambios en public/assets/moments, y se cargan
// de ahí como archivos sueltos, como pide la skill para un proyecto con su propio armado.
const carpeta = `${import.meta.env.BASE_URL}assets/moments/`;
const cargar = (archivo) => import(/* @vite-ignore */ `${carpeta}${archivo}`);

const raiz = document.documentElement;

// Avisa cuántos momentos quedaron montados, como el cargador de la skill: sus pruebas lo esperan.
const contarMontados = () => {
  raiz.dataset.momentsReady = String(document.querySelectorAll('[data-moment-mounted]').length);
};

// Monta un momento sobre su sección igual que el cargador moments.js de la skill, pero atado a React:
// se desmonta al salir de la página. Con «quieto» (la botonera) queda en su estado final, como con
// movimiento reducido. «restaurar» es el selector de un texto que el momento parte en palabras: se
// guarda antes y se vuelve a poner al desmontar, para que pueda montarse otra vez.
export function useMomento(ref, id, { quieto = false, opciones, restaurar } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const texto = restaurar ? el.querySelector(restaurar) : null;
    const textoOriginal = texto?.innerHTML;
    const clasesOriginales = el.className;
    let vigente = true;
    let momento = {};

    const fallar = (error) => {
      // Si el momento falla, la sección se muestra como está escrita.
      el.dataset.momentFailed = String(error?.message || error).slice(0, 120);
      el.classList.remove('is-live');
      el.classList.add('mo-safe', 'is-done');
    };

    Promise.all([cargar('lib.js'), cargar(`${id}/moment.js`)])
      .then(([lib, modulo]) => {
        if (!vigente) return;
        // Un momento liviano dice en su módulo que corre en el celular (word-highlight); el resto queda quieto ahí.
        const enCelular = modulo.phone === true;
        const motivo = quieto ? 'reduced' : enCelular ? (lib.reduced() ? 'reduced' : '') : lib.stillWhy();
        if (motivo) el.dataset.momentStill = motivo;
        const libDelMomento = { ...lib, reduced: () => quieto || (enCelular ? lib.reduced() : lib.still()) };
        try {
          momento = modulo.default(el, opciones || {}, libDelMomento) || {};
          el.dataset.momentMounted = '1';
        } catch (error) {
          fallar(error);
        }
        contarMontados();
      })
      .catch((error) => {
        if (vigente) fallar(error);
      });

    return () => {
      vigente = false;
      momento.destroy?.();
      if (texto) {
        texto.innerHTML = textoOriginal;
        texto.removeAttribute('aria-label');
      }
      el.className = clasesOriginales;
      delete el.dataset.momentMounted;
      delete el.dataset.momentStill;
      delete el.dataset.momentFailed;
      contarMontados();
    };
    // La sección se vuelve a armar (con otra key) cuando cambia «quieto»; las opciones no cambian.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, id, quieto, restaurar]);
}
