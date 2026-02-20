import { useRef } from "react";

function ProfileForm({ perfil, setPerfil }) {

  const fileInputRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;

    setPerfil({
      ...perfil,
      [name]: value
    });
  }

  function handleRedes(index) {
    const nuevasRedes = [...perfil.redes];

    if (nuevasRedes[index].activo === true) {
      nuevasRedes[index].activo = false;
    } else {
      nuevasRedes[index].activo = true;
    }

    setPerfil({
      ...perfil,
      redes: nuevasRedes
    });
  }

  // 🔹 Abrir explorador
  function manejarClicBoton() {
    fileInputRef.current.click();
  }

  // 🔹 Leer imagen desde PC
  function alCambiarArchivo(event) {
    const archivo = event.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onloadend = function () {
      setPerfil({
        ...perfil,
        imagen: reader.result
      });
    };

    reader.readAsDataURL(archivo);
  }

  // 🔹 Eliminar imagen manualmente
  function eliminarImagen() {
    setPerfil({
      ...perfil,
      imagen: ""
    });
  }

  return (
    <div className="form">
      <h2>Editar Perfil</h2>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={perfil.nombre}
        onChange={handleChange}
      />

      <input
        type="text"
        name="rol"
        placeholder="Rol"
        value={perfil.rol}
        onChange={handleChange}
      />

      <textarea
        name="descripcion"
        placeholder="Descripción"
        value={perfil.descripcion}
        onChange={handleChange}
      />

      {/* 🔹 IMAGEN */}
      <label>Foto de Perfil</label>

      {/* input oculto */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={alCambiarArchivo}
        accept="image/*"
        style={{ display: "none" }}
      />

      {/* botón visible */}
      <button type="button" onClick={manejarClicBoton}>
        📸 Cambiar imagen
      </button>

      {perfil.imagen && (
        <button type="button" onClick={eliminarImagen}>
          ❌ Eliminar imagen
        </button>
      )}

      <label>Color Primario</label>
      <input
        type="color"
        name="colorPrimario"
        value={perfil.colorPrimario}
        onChange={handleChange}
      />

      <label>Color Secundario</label>
      <input
        type="color"
        name="colorSecundario"
        value={perfil.colorSecundario}
        onChange={handleChange}
      />

      <h3>Redes Sociales</h3>

      {perfil.redes.map((red, index) => (
        <div key={index}>
          <input
            type="checkbox"
            checked={red.activo}
            onChange={() => handleRedes(index)}
          />
          <label>{red.nombre}</label>
        </div>
      ))}
    </div>
  );
}

export default ProfileForm;