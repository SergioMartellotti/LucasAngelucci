import { EncabezadoPagina, Foto } from '../componentes/Piezas.jsx';
import { arreglos } from '../datos/proyectos.js';
import { biografia } from '../datos/sitio.js';
import { enlace } from '../ruta.js';

export default function Biografia() {
  return (
    <>
      <EncabezadoPagina
        titulo="Biografía"
        bajada={biografia.breve}
        foto={{
          archivo: 'retrato-puerta-ancho.webp',
          alt: 'Lucas Angelucci de traje y corbata negros, delante de un portón de madera con tachas de bronce.',
          proporcion: 'r-4-5',
          posicion: '50% 30%',
        }}
      />

      <section className="bloque" aria-labelledby="trayectoria-titulo">
        <div className="wrap grilla">
          <div className="c1-7">
            <h2 id="trayectoria-titulo">Trayectoria</h2>
            <div className="texto-largo">
              {biografia.parrafos.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="c8-5 columna-lateral">
            <Foto
              archivo="retrato-piano.webp"
              alt="Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared."
              proporcion="r-1-1"
            />
            <div className="lateral-bloque">
              <h3>Arreglos para otros</h3>
              <ul className="lista-simple">
                {arreglos.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bloque" aria-labelledby="formacion-titulo">
        <div className="wrap">
          <h2 id="formacion-titulo">Formación</h2>
          <ul className="filas">
            {biografia.formacion.map((f) => (
              <li key={f.titulo}>
                <span className="filas__a">{f.titulo}</span>
                <span className="filas__b">{f.lugar}</span>
                <span className="filas__c">{f.estado}</span>
              </li>
            ))}
          </ul>
          <p className="bloque__pie">
            <a className="enlace enlace-fila" href={enlace('composicion')}>
              Ver su obra y sus arreglos
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
