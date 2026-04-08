// Componente "presentacional": solo muestra botones.
// No tiene estado propio (useState), toda la lógica viene por props.
function PeliculaControls({
  onOrdenarAsc,   //funcion recibida del padre para ordenar A → Z
  onOrdenarDesc,  //funcion para ordenar Z → A
  soloTerror,     //booleano que indica si el filtro está activo
  onToggleTerror, //funcion para activar/desactivar filtro
}) {
  return (
    <div>
      {/* Al hacer click ejecuta la función que vive en App */}
      <button onClick={onOrdenarAsc}>Ordenar A → Z</button>
      <button onClick={onOrdenarDesc}>Ordenar Z → A</button>

      {/* Texto dinámico usando operador ternario */}
      {/* Si soloTerror es true => Mostrar todas */}
      {/* Si es false => Mostrar solo Terror */}
      <button onClick={onToggleTerror}>
        {soloTerror ? "Mostrar todas" : "Mostrar solo Terror"}
      </button>
    </div>
  );
}

export default PeliculaControls;