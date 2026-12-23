import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Work Sans es la letra sorteada; las otras dos parejas se cargan solo si se eligen en la botonera
// (el navegador baja una fuente recién cuando algún texto la usa).
import '@fontsource-variable/work-sans';
import '@fontsource-variable/work-sans/wght-italic.css';
import '@fontsource-variable/source-serif-4';
import '@fontsource-variable/source-serif-4/opsz-italic.css';
import '@fontsource-variable/libre-franklin';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/hanken-grotesk/wght-italic.css';
import './styles.css';
import App from './App.jsx';
import { aplicarArreglos, arreglosGuardados } from './arreglos.js';

// Los arreglos elegidos se aplican antes de pintar, para que los colores no salten al cargar.
aplicarArreglos(arreglosGuardados());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
