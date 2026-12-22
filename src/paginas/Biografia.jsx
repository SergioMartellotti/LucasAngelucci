import Foto from '../componentes/Foto.jsx';
import { Guarda, Remate, Titulo } from '../componentes/Filete.jsx';
import { EncabezadoPagina } from '../componentes/Piezas.jsx';
import { biografia } from '../datos/sitio.js';
import { arreglos } from '../datos/proyectos.js';

export default function Biografia() {
  return (
    <>
      <EncabezadoPagina rotulo="Pianista · Compositor · Docente" titulo="Biografía">
        <p>{biografia.breve}</p>
      </EncabezadoPagina>

      <section className="contenedor bio">
        <div className="bio-texto texto">
          {biografia.parrafos.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <Remate />
        </div>
        <aside className="bio-lateral">
          <Foto archivo="retrato-piano.webp" alt="Retrato en blanco y negro de Lucas junto a un piano, con sombras de hojas en la pared." ancho={600} alto={600} />
          <Foto
            archivo="acuarela-piano.webp"
            alt="Acuarela de Lucas tocando el piano, inclinado sobre el teclado, en azules y ocres."
            ancho={900}
            alto={900}
            epigrafe="La acuarela de la tapa de «Un día en la vida»."
          />
        </aside>
      </section>

      <Guarda className="contenedor" />

      <section className="seccion contenedor dos-columnas" aria-label="Formación y arreglos">
        <div>
          <Titulo>Formación</Titulo>
          <ul className="lista-datos">
            {biografia.formacion.map((f) => (
              <li key={f.titulo}>
                <strong>{f.titulo}</strong>
                <span>{f.lugar}</span>
                {f.estado && <em>{f.estado}</em>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Titulo>Arreglos para otros</Titulo>
          <ul className="lista-datos">
            {arreglos.map((a) => {
              const [genero, detalle] = a.split(': ');
              return (
                <li key={a}>
                  <strong>{genero}</strong>
                  <span>{detalle}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="seccion contenedor" aria-label="Taller de Composición">
        <Foto
          archivo="taller-composicion.webp"
          alt="Lucas con otros cuatro músicos, abrazados y sonrientes, delante de un telón azul."
          className="foto-ancha"
          ancho={1000}
          alto={752}
          epigrafe="Con colegas, 2026."
        />
      </section>
    </>
  );
}
