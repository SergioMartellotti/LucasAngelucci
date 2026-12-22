import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/piazzolla/opsz.css';
import '@fontsource-variable/piazzolla/opsz-italic.css';
import '@fontsource-variable/josefin-sans';
import './styles.css';
import App from './App.jsx';
import { aplicarDetalles, detallesGuardados } from './detalles.js';

// Los detalles elegidos se aplican antes de pintar, para que los colores no salten al cargar.
aplicarDetalles(detallesGuardados());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
