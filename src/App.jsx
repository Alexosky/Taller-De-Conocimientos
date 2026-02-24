// Traemos las herramientas de React para manejar datos y efectos
import { useState, useEffect } from "react";

// Importamos los otros archivos que arman la página (Formulario y Vista)
import ProfileForm from "./components/ProfileForm";
import ProfilePreview from "./components/ProfilePreview";
import "./App.css"; // Estilos para que todo se vea melo


function App() {

  // Creamos la variable 'perfil' y la función 'setPerfil' para actualizarla
  const [perfil, setPerfil] = useState(() => {

    // El mandadero va al navegador y busca si ya hay algo guardado
    const datosGuardados = localStorage.getItem("perfil");

    // Si encontró algo (no está vacío), lo convierte de texto a objeto y lo usa
    if (datosGuardados) {
      return JSON.parse(datosGuardados);
    }


    // Si el cajón estaba vacío, pone estos datos por defecto para arrancar
    return {
      nombre: "",
      rol: "",
      descripcion: "",
      imagen: "",
      colorPrimario: "#4f46e5",
      colorSecundario: "#ffffff",
      redes: [
        { nombre: "Instagram", activo: true },
        { nombre: "LinkedIn", activo: true },
        { nombre: "GitHub", activo: true }
      ]
    };
  });
  

  // El vigilante: cada que 'perfil' cambie, lo guarda en la web como texto
  useEffect (() => {
    localStorage.setItem("perfil", JSON.stringify(perfil)); // setItem: es la función que guarda datos en el navegador, pero solo acepta texto. 
  }, [perfil]); // Esta es la alarma: solo suena si cambia 'perfil'

  // Lo que se muestra en pantalla
  return (
    <div className="container">
      {/* Le pasamos los datos y el permiso de editar al formulario */}
      <ProfileForm perfil={perfil} setPerfil={setPerfil} />
      
      {/* Solo le pasamos los datos a la vista para que los chismosee */}
      <ProfilePreview perfil={perfil} />
    </div>
  );
}

export default App; // Exportamos la app para que el resto del proyecto la vea