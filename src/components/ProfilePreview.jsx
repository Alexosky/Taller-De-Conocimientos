function ProfilePreview({ perfil }) {
  return (
    <div
      className="preview"
      style={{
        backgroundColor: perfil.colorSecundario,
        border: `3px solid ${perfil.colorPrimario}`
      }}
    >
      {perfil.imagen && (
        <img
          src={perfil.imagen}
          alt="Perfil"
          className="imagen"
        />
      )}

      <h2 style={{ color: perfil.colorPrimario }}>
        {perfil.nombre || "Tu Nombre"}
      </h2>

      <h4>{perfil.rol || "Tu Rol"}</h4>

      <p>{perfil.descripcion}</p>

      <div className="redes">
        {perfil.redes.map((red, index) =>
          red.activo ? (
            <button
              key={index}
              style={{
                backgroundColor: perfil.colorPrimario,
                color: "#fff"
              }}
            >
              {red.nombre}
            </button>
          ) : null
        )}
      </div>
    </div>
  );
}

export default ProfilePreview;