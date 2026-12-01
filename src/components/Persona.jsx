import { Avatar } from './Avatar.jsx';

export function Persona(props) {
  return (
    <div className="Texto">
      <Avatar urlImagen={props.urlImagen} nombre={props.nombre} />
      <h1 className="Nombre">{props.nombre} {props.apellidos}</h1>
      <button onClick={() => props.eliminarAlumno(props.id)}>Eliminar</button>
    </div>
  );
}