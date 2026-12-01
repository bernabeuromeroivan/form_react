import { Persona } from './Persona.jsx';

export function ListaAlumnos(props) {
  return (
    <div className="general">
      {props.alumnos.map((alumno) => (
        <Persona
          key={alumno.id}
          id={alumno.id}
          nombre={alumno.nombre}
          apellidos={alumno.apellidos}
          urlImagen={alumno.urlImagen}
          eliminarAlumno={props.eliminarAlumno}
        />
      ))}
    </div>
  );
}