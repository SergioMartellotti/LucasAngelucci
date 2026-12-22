import { Disco, EncabezadoPagina } from '../componentes/Piezas.jsx';
import { discos } from '../datos/discos.js';

export default function Discos() {
  return (
    <>
      <EncabezadoPagina rotulo="2013 – 2026" titulo="Discos">
        <p>Su obra para piano solo, los discos de sus grupos y las grabaciones en las que tocó, del más nuevo al más viejo.</p>
      </EncabezadoPagina>
      <section className="contenedor grilla-discos" aria-label="Discografía">
        {discos.map((d) => <Disco key={d.id} disco={d} />)}
      </section>
    </>
  );
}
