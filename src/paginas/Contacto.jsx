import { useState } from 'react';
import { EncabezadoPagina } from '../componentes/Piezas.jsx';
import { Titulo } from '../componentes/Filete.jsx';
import { correo, redes } from '../datos/sitio.js';
import { atipico } from '../datos/atipico.js';
import { useTexto } from '../detalles.js';

const motivos = [
  { id: 'concierto', nombre: 'Concierto o evento' },
  { id: 'duo', nombre: 'Atípico Dúo' },
  { id: 'arreglos', nombre: 'Arreglos o música para teatro' },
  { id: 'clases', nombre: 'Clases de piano' },
  { id: 'otro', nombre: 'Otra consulta' },
];

// El sitio no tiene servidor: el formulario arma el correo y lo abre en el programa de correo de quien escribe.
export default function Contacto({ params }) {
  const t = useTexto();
  const inicialMotivo = motivos.some((m) => m.id === params.get('motivo')) ? params.get('motivo') : 'concierto';
  const [motivo, setMotivo] = useState(inicialMotivo);

  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const asunto = `${motivos.find((m) => m.id === motivo).nombre} · ${datos.get('nombre')}`;
    const cuerpo = `${datos.get('mensaje')}\n\n${datos.get('nombre')}`;
    window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  };

  return (
    <>
      <EncabezadoPagina rotulo="Conciertos · Atípico Dúo · clases" titulo={t('tituloContacto')}>
        <p>Para contratar a Lucas o al dúo, encargar arreglos o consultar por clases.</p>
      </EncabezadoPagina>

      <section className="contenedor dos-columnas contacto" aria-label="Formas de contacto">
        <form className="formulario" onSubmit={enviar}>
          <fieldset className="motivos">
            <legend>Motivo</legend>
            {motivos.map((m) => (
              <label key={m.id} className="motivo">
                <input type="radio" name="motivo" value={m.id} checked={motivo === m.id} onChange={() => setMotivo(m.id)} />
                <span>{m.nombre}</span>
              </label>
            ))}
          </fieldset>
          <label className="campo">
            <span>Nombre</span>
            <input name="nombre" autoComplete="name" required />
          </label>
          <label className="campo">
            <span>Mensaje</span>
            <textarea name="mensaje" rows="6" required />
          </label>
          <button className="boton" type="submit">{t('enviar')}</button>
          <p className="formulario-nota">Se abre tu programa de correo con el mensaje listo para mandar a {correo}.</p>
        </form>

        {/* Como en el rediseño: el correo grande y una fila por red, con el nombre y la cuenta. */}
        <div className="contacto-datos">
          <Titulo>Correo y redes</Titulo>
          <a className="contacto-correo" href={`mailto:${correo}`}>{correo}</a>
          <ul className="lista-redes">
            {redes.map((r) => (
              <li key={r.id}>
                <span>{r.nombre}</span>
                <a href={r.url} target="_blank" rel="noreferrer">{r.usuario} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
            <li>
              <span>Atípico Dúo</span>
              <a href={atipico.instagram} target="_blank" rel="noreferrer">@atipicoduo <span aria-hidden="true">↗</span></a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
