import React from 'react';
import App from './App';
import { createRoot } from 'react-dom/client';
import ComponenteModelo from './ComponenteModelo';

const container = document.getElementById("root");

if (!container) {
  throw new Error("Não foi possível encontrar o elemento 'root' no HTML.");
}

// Chama a função createRoot diretamente, sem o "ReactDOM." control + ; comenta linha 
const root = createRoot(container);  
//estava com dor de cabeça tem coisa que eu não fiz olhas os comentarios e o repo do professor

root.render(
  <React.StrictMode>
    <App /> 
    {/* <ComponenteModelo /> */}
  </React.StrictMode>
);


