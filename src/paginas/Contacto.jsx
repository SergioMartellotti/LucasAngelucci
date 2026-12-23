import { useState } from 'react';
import { EncabezadoPagina, Externo } from '../componentes/Piezas.jsx';
import { atipico } from '../datos/atipico.js';
import { contacto, correo, redes } from '../datos/sitio.js';
import { textos } from '../datos/textos.js';

const motivos = [
  { id: 'concierto', nombre: 'Concierto o evento' },
  { id: 'duo', nombre: 'Atípico Dúo' },
  { id: 'arreglos', nombre: 'Arreglos o música para teatro' },
  { id: 'clases', nombre: 'Clases de piano' },
  { id: 'otro', nombre: 'Otra consulta' },
];

// El sitio no tiene servidor: el formulario arma el correo y lo abre en el programa de correo de quien escribe.
export default function Contacto({ params }) {
  const pedido = params.get('motivo');
  const [motivo, setMotivo] = useState(motivos.some((m) => m.id === pedido) ? pedido : 'concierto');

  const preparar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const nombre = datos.get('nombre').trim();
    const asunto = `${motivos.find((m) => m.id === motivo).nombre}: consulta de ${nombre}`;
    const cuerpo = `${datos.get('mensaje').trim()}\n\n${nombre}`;
    window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  };

  return (
    <>
      <EncabezadoPagina titulo="Contacto" bajada={contacto.texto} />

      <section className="bloque" aria-labelledby="formulario-titulo">
        <div className="wrap grilla">
          <form className="c1-7 formulario" onSubmit={preparar} aria-labelledby="formulario-titulo">
            <h2 id="formulario-titulo">Mandale un mensaje</h2>
            <fieldset className="motivos">
              <legend>Sobre qué le escribís</legend>
              {motivos.map((m) => (
                <label key={m.id} className="motivo">
                  <input type="radio" name="motivo" value={m.id} checked={motivo === m.id} onChange={() => setMotivo(m.id)} />
                  <span>{m.nombre}</span>
                </label>
              ))}
            </fieldset>
            <label className="campo">
              <span>Tu nombre</span>
              <input name="nombre" autoComplete="name" required />
            </label>
            <label className="campo">
              <span>Mensaje</span>
              <textarea name="mensaje" rows="6" required />
            </label>
            <div className="fila-botones">
              <button className="btn btn--primary" type="submit">
                {textos.enviar}
              </button>
            </div>
            <p className="formulario__nota">Se abre tu programa de correo con el mensaje listo para mandar a {correo}.</p>
          </form>

          <div className="c8-5 directo">
            <h2>Correo y redes</h2>
            <a className="directo__correo enlace" href={`mailto:${correo}`}>
              {correo}
            </a>
            <ul className="lista-redes">
              {redes.map((r) => (
                <li key={r.id}>
                  <span>{r.nombre}</span>
                  <Externo href={r.url}>{r.usuario}</Externo>
                </li>
              ))}
              <li>
                <span>Atípico Dúo</span>
                <Externo href={atipico.instagram}>@atipicoduo</Externo>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
