import { Esquinas } from './Filete.jsx';
import { img } from '../ruta.js';

// Foto con marco fino. Los filetes de las esquinas se ven según la botonera:
// `portada` los muestra solo en la foto marcada como portada; `todas`, en cualquier foto con marco.
export default function Foto({ archivo, alt, portada = false, lazy = true, className = '', ancho, alto, epigrafe }) {
  return (
    <figure className={`foto ${portada ? 'es-portada' : ''} ${className}`}>
      <span className="foto-marco">
        <img src={img(archivo)} alt={alt} loading={lazy ? 'lazy' : 'eager'} width={ancho} height={alto} />
        <Esquinas />
      </span>
      {epigrafe && <figcaption>{epigrafe}</figcaption>}
    </figure>
  );
}
