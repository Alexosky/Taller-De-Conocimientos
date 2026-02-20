import { useState, useEffect } from "react";
import ProfileForm from "./components/ProfileForm";
import ProfilePreview from "./components/ProfilePreview";
import "./App.css";

function App() {

  // Estado principal del perfil
  const [perfil, setPerfil] = useState(() => {

    // Intentamos obtener datos guardados
    const datosGuardados = localStorage.getItem("perfil");

    // Si existen datos en localStorage
    if (datosGuardados) {
      return JSON.parse(datosGuardados);
    }

    // Si no existen datos, devolvemos estado inicial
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

  // Guardar en localStorage cada vez que cambie el perfil
  useEffect(() => {
    localStorage.setItem("perfil", JSON.stringify(perfil));
  }, [perfil]);

  return (
    <div className="container">
      <ProfileForm perfil={perfil} setPerfil={setPerfil} />
      <ProfilePreview perfil={perfil} />
    </div>
  );
}

export default App;