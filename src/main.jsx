import React from "react"; //Importa la librería base de React.

import ReactDOM from "react-dom/client"; //hace que lo que usted programa se vea en la pantalla del celular o el PC.

import App from "./App"; // Trae el componente principal llamado App

import "./index.css"; // Importa los estilos globales.

ReactDOM.createRoot(document.getElementById("root")).render( // Aquí le da permiso a React de mostrar lo que hay en App.jsx dentro del elemento con id "root" en el HTML.
  
  // React.StrictMode es una herramienta para destacar problemas potenciales en la aplicación. No renderiza nada en la interfaz de usuario, pero activa advertencias y comprobaciones adicionales para ayudar a los desarrolladores a escribir código más seguro y eficiente.
  <React.StrictMode> 
    <App />
  </React.StrictMode>
);