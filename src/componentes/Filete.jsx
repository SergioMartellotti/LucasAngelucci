import { useEffect, useId, useRef } from 'react';
import { arranqueEspiral, brillo, curva, diagonal, espiral, perfil, pincelada, puntoDeEspiral, unir } from './pincel.js';

// Adornos de fileteado porteño. Siguen la gramática de los maestros (Venturo, Untroib, Arce):
// volutas que se enrulan, hojas de acanto hechas de «dedos», perlas, una piedra facetada al centro,
// luces pintadas sobre cada hoja, simetría y marcos con las esquinas mordidas hacia adentro.
// Los colores salen de variables CSS (--f-hoja, --f-piedra, --f-fino…), así cada paleta los cambia.

// Formas de grosor de las pinceladas.
const formaVoluta = perfil([0, 0.3], [0.3, 1], [0.62, 0.6], [1, 0.14]);
const formaDedo = perfil([0, 0.25], [0.28, 1], [1, 0]);
const formaFino = perfil([0, 0], [0.14, 1], [0.8, 0.8], [1, 0]);

// Una voluta con tallo: el trazo sale de `desde`, entra a la espiral sin quiebre y se enrula.
function voluta({ desde, salida, ...espec }) {
  const giro = espiral({ ...espec, pasos: 2 })[0];
  const [dx, dy] = arranqueEspiral(espec);
  const tallo = curva(desde, salida, [giro[0] - dx * 7, giro[1] - dy * 7], giro, 12);
  return unir(tallo, espiral({ ...espec, pasos: 46 }));
}

// Piedra facetada (el «diamante» del filete): rombo con una cara iluminada y otra en sombra.
function Piedra({ x, y, ancho, alto }) {
  const arriba = `${x} ${y - alto}`;
  const derecha = `${x + ancho} ${y}`;
  const abajo = `${x} ${y + alto}`;
  const izquierda = `${x - ancho} ${y}`;
  const centro = `${x} ${y}`;
  return (
    <g className="f-piedra">
      <path d={`M${arriba}L${derecha}L${abajo}L${izquierda}Z`} />
      <path className="f-luz" d={`M${arriba}L${centro}L${izquierda}Z`} />
      <path className="f-sombra" d={`M${derecha}L${abajo}L${centro}Z`} />
      <circle className="f-destello" cx={x - ancho * 0.38} cy={y - alto * 0.42} r={Math.max(0.6, ancho * 0.13)} />
    </g>
  );
}

function Perla({ x, y, r }) {
  return (
    <g className="f-perla">
      <circle cx={x} cy={y} r={r} />
      {r > 1 && <circle className="f-destello" cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.32} />}
    </g>
  );
}

// Dedo de acanto: nace en `base` y se curva según los tres desplazamientos (como un Bézier relativo).
const dedo = (base, c1, c2, punta, grosor) => [
  curva(base, [base[0] + c1[0], base[1] + c1[1]], [base[0] + c2[0], base[1] + c2[1]], [base[0] + punta[0], base[1] + punta[1]]),
  grosor,
];

// Punto del borde de una voluta donde nace un dedo, un poco metido en el trazo para que no quede suelto.
function nacimiento(espec, grados, metido) {
  const { punto, afuera } = puntoDeEspiral(espec, grados);
  return [punto[0] + afuera[0] * metido, punto[1] + afuera[1] * metido];
}

/* Guarda ------------------------------------------------------------------- */
// Media guarda (la derecha); la izquierda es su espejo. viewBox 240 × 40, centro en (120, 20).
// Dos volutas nacen de la piedra: la de arriba se enrula hacia abajo con tres dedos de acanto,
// la de abajo hacia arriba; tres perlas siguen al dedo largo y un filete fino se pierde en la línea.

const guardaMitad = (() => {
  const arriba = { centro: [156, 18.6], radio: 11, final: 2.1, angulo: 232, vueltas: 1.3 };
  const principal = voluta({ desde: [127.5, 20], salida: [134, 20.4], ...arriba });
  const contra = voluta({ desde: [124.4, 24.6], salida: [131, 29.6], centro: [190, 25.6], radio: 6, final: 1.3, angulo: 90, vueltas: 1.15, horario: false });
  const dedos = [
    dedo(nacimiento(arriba, 300, 1.6), [7, -4.4], [19, -3.2], [23.5, 3], 4.2),
    dedo(nacimiento(arriba, 328, 1.4), [6, -1.6], [13.5, 0.2], [16, 5.6], 3.3),
    dedo(nacimiento(arriba, 355, 1.2), [3.6, 0.4], [7.4, 3], [8.4, 7], 2.4),
  ];
  const fino = curva([194.4, 24.4], [205, 20.4], [222, 19.8], [240, 20]);
  return {
    hojas: [
      pincelada(principal, 5.6, formaVoluta),
      pincelada(contra, 3.3, formaVoluta),
      ...dedos.map(([c, g]) => pincelada(c, g, formaDedo)),
    ],
    brillos: [
      brillo(principal, 5.6, formaVoluta, -1),
      brillo(contra, 3.3, formaVoluta, 1),
      ...dedos.slice(0, 2).map(([c, g]) => brillo(c, g, formaDedo, -1)),
    ],
    fino: pincelada(fino, 1.25, perfil([0, 0], [0.18, 1], [1, 0.8])),
    remates: [principal.at(-1), contra.at(-1)],
  };
})();

function MitadGuarda({ gradiente }) {
  return (
    <>
      {guardaMitad.hojas.map((d) => <path key={d.slice(0, 20)} className="f-hoja" d={d} />)}
      {guardaMitad.brillos.map((d) => <path key={d.slice(0, 20)} className="f-brillo" d={d} />)}
      <path className="f-fino" d={guardaMitad.fino} style={{ fill: `url(#${gradiente})` }} />
      {guardaMitad.remates.map(([x, y]) => <circle key={x} className="f-hoja" cx={x} cy={y} r="1.5" />)}
      <Perla x={189.6} y={15.6} r={1.55} />
      <Perla x={193.9} y={17.5} r={1.15} />
      <Perla x={197.5} y={19} r={0.8} />
    </>
  );
}

function DibujoGuarda({ viewBox = '0 0 240 40' }) {
  // El filete fino se desvanece hasta el tono de la línea: hace falta un degradé con nombre propio.
  const gradiente = `fino${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradiente} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--f-fino)" />
          <stop offset="1" stopColor="var(--f-fino)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <MitadGuarda gradiente={gradiente} />
      <g transform="translate(240 0) scale(-1 1)">
        <MitadGuarda gradiente={gradiente} />
      </g>
      <Piedra x={120} y={20} ancho={7.5} alto={10.5} />
    </svg>
  );
}

// Separador entre secciones: la guarda al centro de una línea fina.
// Cuando entra en pantalla se marca con `pintada` (la botonera puede animarla como un pincel).
export function Guarda({ className = '' }) {
  const ref = useVistaUnaVez();
  return (
    <div ref={ref} className={`guarda ${className}`} role="presentation">
      <DibujoGuarda />
    </div>
  );
}

// Remate al final de un texto largo: el corazón de la guarda, sin las líneas.
export function Remate() {
  const ref = useVistaUnaVez();
  return (
    <div ref={ref} className="remate" role="presentation">
      <DibujoGuarda viewBox="52 3 136 32" />
    </div>
  );
}

/* Esquinas ----------------------------------------------------------------- */
// Esquinero para marcos: la esquina mordida (cuarto de círculo hacia adentro) con una perla,
// una voluta con dos dedos a lo largo de cada borde y una piedra en la esquina de adentro.
// Medidas en píxeles: el marco tiene 22 px de banda y una línea interior a 4 px de la foto.

// Un borde del esquinero: la voluta nace junto a la mordida, echa dos dedos y sigue en un filete
// fino que termina en un rulito. El otro borde es el mismo, espejado sobre la diagonal.
const esquinaBorde = (() => {
  const espiralBorde = { centro: [30, 9.4], radio: 6.8, final: 1.3, angulo: 210, vueltas: 1.2 };
  const giro = voluta({ desde: [8.6, 8.2], salida: [14.5, 9.8], ...espiralBorde });
  const dedos = [
    dedo(nacimiento(espiralBorde, 300, 1.1), [5, -2.4], [12.5, -2.2], [16.5, 1.8], 2.6),
    dedo(nacimiento(espiralBorde, 335, 1), [4, -0.4], [8.6, 1], [10.6, 4.6], 2),
  ];
  const rulito = voluta({ desde: [47.6, 12.8], salida: [52, 13.6], centro: [60.5, 9.8], radio: 2.8, final: 0.7, angulo: 180, vueltas: 1.05 });
  return { giro, dedos, rulito };
})();

function trazosDeBorde({ giro, dedos, rulito }, lado) {
  return {
    hojas: [pincelada(giro, 3.4, formaVoluta), ...dedos.map(([c, g]) => pincelada(c, g, formaDedo))],
    brillos: [brillo(giro, 3.4, formaVoluta, -lado), brillo(dedos[0][0], dedos[0][1], formaDedo, -lado)],
    fino: pincelada(rulito, 1.1, formaFino),
    remate: giro.at(-1),
  };
}

const bordesDeEsquina = [
  trazosDeBorde(esquinaBorde, 1),
  trazosDeBorde(
    {
      giro: diagonal(esquinaBorde.giro),
      dedos: esquinaBorde.dedos.map(([c, g]) => [diagonal(c), g]),
      rulito: diagonal(esquinaBorde.rulito),
    },
    -1,
  ),
];

function Esquina({ className }) {
  return (
    <svg className={`esquina ${className}`} viewBox="0 0 72 72" aria-hidden="true" focusable="false">
      <circle className="f-tapa" cx="0" cy="0" r="9.6" />
      <path className="f-marco" d="M9.6 0.5A9.6 9.6 0 0 1 0.5 9.6" />
      <Perla x={4.2} y={4.2} r={2.3} />
      {bordesDeEsquina.map((b) => (
        <g key={b.remate.join()}>
          {b.hojas.map((d) => <path key={d.slice(0, 20)} className="f-hoja" d={d} />)}
          {b.brillos.map((d) => <path key={d.slice(0, 20)} className="f-brillo" d={d} />)}
          <path className="f-fino" d={b.fino} />
          <circle className="f-hoja" cx={b.remate[0]} cy={b.remate[1]} r="1" />
        </g>
      ))}
      <Piedra x={18.5} y={18.5} ancho={3.4} alto={3.4} />
    </svg>
  );
}

export function Esquinas() {
  return (
    <span className="esquinas" aria-hidden="true">
      <Esquina className="arriba-izq" />
      <Esquina className="arriba-der" />
      <Esquina className="abajo-izq" />
      <Esquina className="abajo-der" />
    </span>
  );
}

/* Otros -------------------------------------------------------------------- */

// Indicación de compás, como al principio de una partitura: un 2 sobre un 4.
export function Compas() {
  return (
    <span className="compas" aria-hidden="true">
      <span>2</span>
      <span>4</span>
    </span>
  );
}

// Título de sección con el compás opcional delante.
export function Titulo({ nivel = 2, children, className = '', id }) {
  const Etiqueta = `h${nivel}`;
  return (
    <Etiqueta className={`titulo ${className}`} id={id}>
      <Compas />
      <span className="titulo-texto">{children}</span>
    </Etiqueta>
  );
}

// Marca el adorno la primera vez que entra en pantalla (para la opción «Filetes que se pintan»).
function useVistaUnaVez() {
  const ref = useRef(null);
  useEffect(() => {
    const elemento = ref.current;
    if (!elemento || !('IntersectionObserver' in window)) {
      elemento?.classList.add('pintada');
      return undefined;
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          elemento.classList.add('pintada');
          observador.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);
  return ref;
}
