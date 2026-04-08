// Función auxiliar (NO es un componente)
// Devuelve un icono según el género de la película
function iconoPorGenero(genero) {
  if (!genero) return "⭐";
  const g = genero.trim().toLowerCase();
  if (g === "terror") return "💀";
  if (g === "amor") return "❤️";
  return "⭐";
}

// Componente que representa UNA película (una fila de la lista)
// Recibe:
// - pelicula: objeto con todos los datos
// - onBorrar: función del padre para borrar por id
function PeliculaItem({ pelicula, onBorrar }) {
  return (
    <li>
      <span>{iconoPorGenero(pelicula.genero)} </span>
      <strong>{pelicula.titulo}</strong>{" "}
      <span>- {pelicula.descripcion}</span>{" "}
      <span>| {pelicula.duracionMinutos} min</span>{" "}
      <span>| Estreno: {pelicula.fechaEstreno}</span>{" "}

      {/* Contador de comentarios */}
      {/* Si comentarios es null/undefined, mostramos 0 */}
      <span>| Comentarios: {pelicula.comentarios ? pelicula.comentarios.length : 0}</span>

      {/* Al hacer click se llama a la función del padre */}
      {/* Usamos arrow function para pasar el id */}
      <button onClick={() => onBorrar(pelicula.id)}>Borrar</button>
    </li>
  );
}

export default PeliculaItem;