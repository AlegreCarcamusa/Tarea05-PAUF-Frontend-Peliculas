import { useEffect, useState } from "react";

// Formulario controlado para crear un nuevo comentario
// Recibe:
// - peliculas: lista de películas para el desplegable
// - usuarios: lista de usuarios para el desplegable
// - onCrearComentario: función del padre para crear un comentario con películaId + datos
function ComentarioForm({ peliculas, usuarios, onCrearComentario }) {
  const [peliculaId, setPeliculaId] = useState("");
  const [autorId, setAutorId] = useState("");
  const [texto, setTexto] = useState("");

  // Si hay pelis, deja seleccionada por defecto la primera
  useEffect(() => {
    if (!peliculaId && peliculas.length > 0) {
      setPeliculaId(peliculas[0].id);
    }
  }, [peliculas, peliculaId]);

  // Si hay usuarios, deja seleccionado por defecto el primero
  useEffect(() => {
    if (!autorId && usuarios.length > 0) {
      setAutorId(usuarios[0].id);
    }
  }, [usuarios, autorId]);

  // Al enviar el formulario, validamos que haya película, autor y texto, y luego llamamos a la función del padre
  function handleSubmit(e) {
    e.preventDefault();

    if (!peliculaId) {
      alert("Selecciona una película");
      return;
    }
    if (!autorId) {
      alert("Selecciona un usuario");
      return;
    }
    if (!texto.trim()) {
      alert("Escribe un comentario");
      return;
    }

    onCrearComentario(peliculaId, { autorId, texto });

    setTexto("");
  }
 //
  return (
    <form onSubmit={handleSubmit}>
      <select value={peliculaId} onChange={(e) => setPeliculaId(e.target.value)}>
        {peliculas.map((p) => (
          <option key={p.id} value={p.id}>
            {p.titulo}
          </option>
        ))}
      </select>

      <select value={autorId} onChange={(e) => setAutorId(e.target.value)}>
        {usuarios.map((u) => (
          <option key={u.id} value={u.id}>
            {u.nombre}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Comentario"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button type="submit">Añadir comentario</button>
    </form>
  );
}

export default ComentarioForm;