

// Traemos el hook useRef de React para manejar referencias directas al DOM
import { useRef } from "react";

// Definimos el componente ProfileForm que recibe 'perfil' y 'setPerfil' como props para mostrar y actualizar los datos del perfil
function ProfileForm({ perfil, setPerfil }) {

  // Creamos una referencia para controlar el input de tipo archivo que estará oculto
  const fileInputRef = useRef(null);

  // Función para manejar cambios en los inputs de texto y color
  function handleChange(e) {
    // Extraemos el nombre del input (name) y su contenido (value)
    const { name, value } = e.target; //busca el campo que se editó y su nuevo valor

    // Actualizamos el estado manteniendo lo anterior (...perfil) y cambiando solo el campo editado
    setPerfil({
      ...perfil,
      [name]: value
    });
  }

  // Función para activar o desactivar las redes sociales mediante su posición (index)
  function handleRedes(index) {
    // Creamos una copia del arreglo de redes para no modificar el original directamente
    const nuevasRedes = [...perfil.redes];

    // Si está activo lo pone en falso, si está en falso lo pone en verdadero (Toggle)
    if (nuevasRedes[index].activo === true) {
      nuevasRedes[index].activo = false;
    } else {
      nuevasRedes[index].activo = true;
    }

    // Actualizamos el estado con la nueva lista de redes modificada
    setPerfil({
      ...perfil,
      redes: nuevasRedes
    });
  }

  // Función que simula un clic en el input de archivo oculto
  function manejarClicBoton() {
    fileInputRef.current.click();
  }

  // Función que se ejecuta cuando el usuario selecciona una foto desde su PC
  function alCambiarArchivo(event) {
    // Capturamos el primer archivo seleccionado
    const archivo = event.target.files[0];

    // Si no hay archivo, cancelamos la función
    if (!archivo) return;

    // Creamos un lector de archivos para convertir la imagen a un formato legible
    const reader = new FileReader();

    // Cuando el lector termine de procesar la imagen...
    reader.onloadend = function () {
      // Guardamos la imagen procesada (en base64) en el estado del perfil
      setPerfil({
        ...perfil,
        imagen: reader.result // reader.result contiene la imagen convertida a texto en formato base64, que es lo que se puede mostrar en la web
      });
    };

    // Iniciamos la lectura del archivo como una URL de datos
    reader.readAsDataURL(archivo); // esto convierte el texto a la imagen para poder usar el src.
  }

  // Función para borrar la imagen actual estableciéndola como un texto vacío
  function eliminarImagen() {
    setPerfil({
      ...perfil,
      imagen: ""
    });
  }

  // Iniciamos el retorno del código HTML (JSX)
  return (
    <div className="form">
      <h2>Editar Perfil</h2>

      {/* Input para el nombre: sincronizado con el estado y handleChange */}
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={perfil.nombre} 
        onChange={handleChange}
      />

      {/* Input para el rol profesional */}
      <input
        type="text"
        name="rol"
        placeholder="Rol"
        value={perfil.rol}
        onChange={handleChange}
      />

      {/* Area de texto para la descripción personal */}
      <textarea
        name="descripcion"
        placeholder="Descripción"
        value={perfil.descripcion}
        onChange={handleChange}
      />

      <label>Foto de Perfil</label>

      {/* Input de archivo oculto vinculado a la referencia fileInputRef */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={alCambiarArchivo} //
        accept="image/*" // Solo acepta archivos de imagen para evitar que el usuario suba archivos no válidos
        style={{ display: "none" }}
      />

      {/* Botón visual que activa el input oculto al hacer clic */}
      <button type="button" onClick={manejarClicBoton}>
        📸 Cambiar imagen
      </button>

      {/* Si hay una imagen cargada, muestra el botón para eliminarla */}
      {perfil.imagen && (
        <button type="button" onClick={eliminarImagen}>
          ❌ Eliminar imagen
        </button>
      )}

      <label>Color Primario</label>
      {/* Input de tipo color para el tema principal */}
      <input
        type="color"
        name="colorPrimario"
        value={perfil.colorPrimario}
        onChange={handleChange}
      />

      <label>Color Secundario</label>
      {/* Input de tipo color para el tema secundario */}
      <input
        type="color"
        name="colorSecundario"
        value={perfil.colorSecundario}
        onChange={handleChange}
      />

      <h3>Redes Sociales</h3>

      {/* Mapeamos el arreglo de redes para crear un checkbox por cada una */}
      {perfil.redes.map((red, index) => (//
        <div key={index}> 
          <input
            type="checkbox" 
            checked={red.activo} // El checkbox se marca o desmarca según el valor de 'activo' de cada red
            onChange={() => handleRedes(index)} // Al cambiar el estado del checkbox, se llama a handleRedes con el índice de la red para actualizar su estado en el perfil
          />
          <label>{red.nombre}</label>
        </div>
      ))}
    </div>
  );
}

// Exportamos el componente para que pueda ser usado en App.js
export default ProfileForm;