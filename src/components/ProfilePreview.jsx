// Componente que recibe el objeto perfil desde App
function ProfilePreview({ perfil }) {
  return (
    // Contenedor principal del preview
    <div
      className="preview" // Clase CSS normal
      style={{
        // Estilos dinámicos que dependen del estado
        backgroundColor: perfil.colorSecundario, // Fondo según color secundario
        border: `3px solid ${perfil.colorPrimario}` // Borde según color primario
      }}
    >

      {/* Renderizado condicional: 
          Si existe una imagen en el estado, se muestra */}
      {perfil.imagen && (
        <img
          src={perfil.imagen} // Imagen guardada en el estado (base64)
          alt="Perfil"
          className="imagen" // Clase CSS para darle forma circular
        />
      )}

      {/* Nombre del usuario 
          Si no hay nombre escrito, muestra "Tu Nombre" */}
      <h2 style={{ color: perfil.colorPrimario }}>
        {perfil.nombre || "Tu Nombre"}
      </h2>

      {/* Rol del usuario
          Si está vacío, muestra texto por defecto */}
      <h4>
        {perfil.rol || "Tu Rol"}
      </h4>

      {/* Descripción del usuario */}
      <p>
        {perfil.descripcion}
      </p>

      {/* Contenedor de redes sociales */}
      <div className="redes">

        {/* Recorremos el arreglo de redes */}
        {perfil.redes.map((red, index) =>

          // Si la red está activa (true)
          red.activo ? (

            // Se crea un botón para esa red
            <button
              key={index} // Clave única para que React identifique el elemento
              style={{
                backgroundColor: perfil.colorPrimario, // Fondo dinámico
                color: "#fff" // Texto blanco
              }}
            >
              {red.nombre} {/* Nombre de la red (Instagram, LinkedIn, etc.) */}
            </button>

          ) : null // Si no está activa, no se muestra nada
        )}
      </div>
    </div>
  );
}

// Exportamos el componente para usarlo en App.jsx
export default ProfilePreview;