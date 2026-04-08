import { useState } from "react";

// Formulario controlado para crear una nueva película
// No hace fetch: solo recoge datos y los envía al padre (App) mediante onCrear
function PeliculaForm({ onCrear }) {
  // Estados de cada campo del formulario
  // Cada input/select está ligado a su useState
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fechaEstreno, setFechaEstreno] = useState("");
  const [genero, setGenero] = useState("General");
  const [duracionMinutos, setDuracionMinutos] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // Objeto que espera el backend para crear una película
    const nuevaPelicula = {
      titulo,
      descripcion,
      fechaEstreno,
      genero,
      duracionMinutos: Number(duracionMinutos),
    };

    // Llamamos a la función del padre (App)
    onCrear(nuevaPelicula);

    // Reset del formulario a valores iniciales
    setTitulo("");
    setDescripcion("");
    setFechaEstreno("");
    setGenero("General");
    setDuracionMinutos("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <input
        type="date"
        value={fechaEstreno}
        onChange={(e) => setFechaEstreno(e.target.value)}
      />

      <select
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
      >
        <option value="General">General</option>
        <option value="Amor">Amor</option>
        <option value="Terror">Terror</option>
        <option value="Accion">Accion</option>
      </select>

      <input
        type="number"
        placeholder="Duración"
        value={duracionMinutos}
        onChange={(e) => setDuracionMinutos(e.target.value)}
      />

      <button type="submit">Añadir</button>
    </form>
  );
}

export default PeliculaForm;