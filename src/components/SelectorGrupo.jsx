import { grupos } from "../App";

export function SelectorGrupo(props) {
  
  function controlCambioGrupo(event) {
    props.setGrupo(event.target.value);
  }

  return (
    <div>
      <select onChange={controlCambioGrupo}>
        {grupos.map(g => (
          <option value={g}>{g}</option>
        ))}
      </select>
    </div>
  );
}