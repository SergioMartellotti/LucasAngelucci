// El pincel de los filetes. En el fileteado porteño cada hoja y cada voluta es una pincelada
// que nace fina, engorda y vuelve a afinarse; acá se arma igual: se traza el centro del trazo
// (curvas y espirales) y se le da grosor con un perfil. Todo en unidades del viewBox.

const redondear = (n) => Math.round(n * 10) / 10 || 0;

// Puntos de una curva de Bézier cúbica.
export function curva(p0, p1, p2, p3, pasos = 18) {
  const puntos = [];
  for (let i = 0; i <= pasos; i += 1) {
    const t = i / pasos;
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    puntos.push([a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]);
  }
  return puntos;
}

// Espiral logarítmica, la forma de las volutas: arranca en `radio` y se cierra hasta `final`.
// `horario` es el sentido en pantalla; `achatar` aplasta la espiral en vertical.
export function espiral({ centro, radio, final, angulo, vueltas, horario = true, achatar = 1, pasos = 48 }) {
  const giro = vueltas * 2 * Math.PI;
  const k = Math.log(radio / final) / giro;
  const signo = horario ? 1 : -1;
  const puntos = [];
  for (let i = 0; i <= pasos; i += 1) {
    const s = (i / pasos) * giro;
    const a = (angulo * Math.PI) / 180 + signo * s;
    const r = radio * Math.exp(-k * s);
    puntos.push([centro[0] + r * Math.cos(a), centro[1] + r * achatar * Math.sin(a)]);
  }
  return puntos;
}

// Dirección en la que arranca una espiral, para entrar en ella sin quiebre.
export function arranqueEspiral({ radio, final, angulo, vueltas, horario = true, achatar = 1 }) {
  const k = Math.log(radio / final) / (vueltas * 2 * Math.PI);
  const a = (angulo * Math.PI) / 180;
  const signo = horario ? 1 : -1;
  const x = -k * Math.cos(a) - signo * Math.sin(a);
  const y = (-k * Math.sin(a) + signo * Math.cos(a)) * achatar;
  const largo = Math.hypot(x, y);
  return [x / largo, y / largo];
}

// Punto de una espiral en un ángulo dado (en grados, contando desde donde arranca), con la
// dirección hacia afuera: sirve para hacer nacer una hoja del borde de la voluta.
export function puntoDeEspiral({ centro, radio, final, angulo, vueltas, horario = true, achatar = 1 }, grados) {
  const k = Math.log(radio / final) / (vueltas * 2 * Math.PI);
  const s = (Math.abs(grados - angulo) * Math.PI) / 180;
  const a = (grados * Math.PI) / 180;
  const r = radio * Math.exp(-k * s);
  const afuera = [Math.cos(a), Math.sin(a) * achatar];
  return { punto: [centro[0] + r * Math.cos(a), centro[1] + r * achatar * Math.sin(a)], afuera, horario };
}

// Une tramos seguidos sin repetir el punto donde se tocan.
export const unir = (...tramos) => tramos.reduce((todo, tramo) => (todo.length ? [...todo, ...tramo.slice(1)] : [...tramo]), []);

// Perfil de grosor a partir de puntos [posición, grosor], los dos entre 0 y 1, con pasos suaves.
export function perfil(...marcas) {
  return (t) => {
    for (let i = 1; i < marcas.length; i += 1) {
      const [t0, g0] = marcas[i - 1];
      const [t1, g1] = marcas[i];
      if (t <= t1) {
        const f = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
        return g0 + (g1 - g0) * (1 - Math.cos(Math.PI * f)) / 2;
      }
    }
    return marcas[marcas.length - 1][1];
  };
}

// Curva suave (Catmull-Rom) que pasa por todos los puntos.
function trazar(puntos, cerrada) {
  const n = puntos.length;
  const p = (i) => (cerrada ? puntos[(i + n) % n] : puntos[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${redondear(puntos[0][0])} ${redondear(puntos[0][1])}`;
  const tramos = cerrada ? n : n - 1;
  for (let i = 0; i < tramos; i += 1) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${redondear(c1[0])} ${redondear(c1[1])} ${redondear(c2[0])} ${redondear(c2[1])} ${redondear(p2[0])} ${redondear(p2[1])}`;
  }
  return cerrada ? `${d}Z` : d;
}

// Largo acumulado de cada punto, de 0 a 1.
function avance(puntos) {
  const largos = [0];
  for (let i = 1; i < puntos.length; i += 1) {
    largos.push(largos[i - 1] + Math.hypot(puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]));
  }
  const total = largos[largos.length - 1] || 1;
  return largos.map((l) => l / total);
}

// Normal (perpendicular) del trazo en cada punto.
function normales(puntos) {
  return puntos.map((_, i) => {
    const a = puntos[Math.max(0, i - 1)];
    const b = puntos[Math.min(puntos.length - 1, i + 1)];
    const largo = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [-(b[1] - a[1]) / largo, (b[0] - a[0]) / largo];
  });
}

// Contorno de una pincelada: el centro `puntos`, el grosor máximo y cómo varía a lo largo.
export function pincelada(puntos, grosor, forma = perfil([0, 0], [0.5, 1], [1, 0])) {
  const t = avance(puntos);
  const n = normales(puntos);
  const izquierda = [];
  const derecha = [];
  puntos.forEach(([x, y], i) => {
    const medio = (grosor * forma(t[i])) / 2;
    izquierda.push([x + n[i][0] * medio, y + n[i][1] * medio]);
    derecha.push([x - n[i][0] * medio, y - n[i][1] * medio]);
  });
  // Las puntas finas quedan en un solo punto, para que la curva no haga rulos raros.
  if (forma(1) === 0) derecha.pop();
  derecha.reverse();
  if (forma(0) === 0) derecha.pop();
  return trazar([...izquierda, ...derecha], true);
}

// El brillo: la luz que el fileteador pinta sobre cada hoja, corrida hacia un borde.
export function brillo(puntos, grosor, forma, lado = 1) {
  const t = avance(puntos);
  const n = normales(puntos);
  const corridos = puntos.map(([x, y], i) => {
    const corrimiento = lado * grosor * forma(t[i]) * 0.2;
    return [x + n[i][0] * corrimiento, y + n[i][1] * corrimiento];
  });
  return pincelada(corridos, grosor * 0.26, (s) => forma(s) * Math.sin(Math.PI * Math.min(1, Math.max(0, (s - 0.06) / 0.8))));
}

// Espejo horizontal de una lista de puntos alrededor de `eje`.
export const espejar = (puntos, eje) => puntos.map(([x, y]) => [2 * eje - x, y]);

// Espejo sobre la diagonal (cambia x por y): para las esquinas.
export const diagonal = (puntos) => puntos.map(([x, y]) => [y, x]);
