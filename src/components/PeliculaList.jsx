import PeliculaItem from "./PeliculaItem";

// Componente encargado de mostrar la lista completa.
// Recibe por props:
// - peliculas: array de películas a mostrar
// - onBorrar: función que viene de App para eliminar una película

function PeliculaList({ peliculas, onBorrar }) {
  return (
    <ul>
      {peliculas.map((p) => (
        <PeliculaItem
          key={p.id}        // key es obligatoria en listas para que React identifique cada elemento
          pelicula={p}      // Pasamos la película completa al componente hijo
          onBorrar={onBorrar} // Pasamos la función de borrar al componente hijo para que pueda llamarla con el id correcto
        />
      ))}
    </ul>
  );
}

export default PeliculaList;