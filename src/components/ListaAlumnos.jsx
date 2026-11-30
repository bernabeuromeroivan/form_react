import { alumnos } from '../App';
import { Persona } from './Persona.jsx';

export function ListaAlumnos() {
  return (
    <div className="general">
      {alumnos.map(alumno => (
        <Persona
            key={alumno.id}
            nombre={alumno.nombre}
            apellidos={alumno.apellidos}
            urlImagen={alumno.urlImagen}
        />
      ))}
    </div>
  );
}