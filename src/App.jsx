import './App.css';
import { useState } from 'react';
import { ListaAlumnos } from './components/ListaAlumnos.jsx';
import { SelectorGrupo } from './components/SelectorGrupo.jsx';
import { v4 as uuidv4 } from 'uuid';

export const alumnosIniciales = [
  {
    id: 1,
    nombre: 'Vinicius',
    apellidos: 'J.r',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxMyvaLeeYCp6dm_Xl2AEkMdYsm9iA-HAaTTeJFwB01A&s=10',
    grupo: "DAW1"
  },
  {
    id: 2,
    nombre: 'Umar',
    apellidos: 'Sadiq',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwQ8WnT5nDEX22LR4_hrcwMKP5hDKveaD4x1PWOQGaiA&s=10',
    grupo: "ARI1"
  },
  {
    id: 3,
    nombre: 'Hugo',
    apellidos: 'Duro',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTecMakSvdHBolm6aT8YVdoXUlew8_oxdiiuIaUvil5ML6o1s83g1XpbpH9&s=10',
    grupo: "DAW2"
  },
  {
    id: 4,
    nombre: 'Antonio',
    apellidos: 'Rudiger',
    urlImagen: 'https://underarmour.scene7.com/is/image/Underarmour/FW25_Q3_Athlete_Page_Rudiger_Portrait_Site_5_4?qlt=85&wid=959&hei=767',
    grupo: "DAW1"
  },
  {
    id: 5,
    nombre: 'Jude',
    apellidos: 'Bellingham',
    urlImagen: 'https://ui-avatars.com/api/?name=Jude+Bellingham&background=random',
    grupo: "DAW2"
  },
  {
    id: 6,
    nombre: 'Lamine',
    apellidos: 'Yamal',
    urlImagen: 'https://ui-avatars.com/api/?name=Lamine+Yamal&background=random',
    grupo: "ARI1"
  },
  {
    id: 7,
    nombre: 'Pedri',
    apellidos: 'González',
    urlImagen: 'https://ui-avatars.com/api/?name=Pedri+Gonzalez&background=random',
    grupo: "ARI2"
  },
  {
    id: 8,
    nombre: 'Kylian',
    apellidos: 'Mbappé',
    urlImagen: 'https://ui-avatars.com/api/?name=Kylian+Mbappe&background=random',
    grupo: "DAW2"
  },
  {
    id: 9,
    nombre: 'Antoine',
    apellidos: 'Griezmann',
    urlImagen: 'https://ui-avatars.com/api/?name=Antoine+Griezmann&background=random',
    grupo: "ARI2"
  },
  {
    id: 10,
    nombre: 'Robert',
    apellidos: 'Lewandowski',
    urlImagen: 'https://ui-avatars.com/api/?name=Robert+Lewandowski&background=random',
    grupo: "DAW1"
  },
  {
    id: 11,
    nombre: 'Dani',
    apellidos: 'Carvajal',
    urlImagen: 'https://ui-avatars.com/api/?name=Dani+Carvajal&background=random',
    grupo: "ARI1"
  },
  {
    id: 12,
    nombre: 'Rodri',
    apellidos: 'Hernández',
    urlImagen: 'https://ui-avatars.com/api/?name=Rodri+Hernandez&background=random',
    grupo: "DAW2"
  },
  {
    id: 13,
    nombre: 'Gavi',
    apellidos: 'Páez',
    urlImagen: 'https://ui-avatars.com/api/?name=Gavi+Paez&background=random',
    grupo: "ARI2"
  },
  {
    id: 14,
    nombre: 'Fede',
    apellidos: 'Valverde',
    urlImagen: 'https://ui-avatars.com/api/?name=Fede+Valverde&background=random',
    grupo: "DAW1"
  },
  {
    id: 15,
    nombre: 'Isco',
    apellidos: 'Alarcón',
    urlImagen: 'https://ui-avatars.com/api/?name=Isco+Alarcon&background=random',
    grupo: "ARI1"
  }
];

export const grupos = ["DAW1", "DAW2", "ARI1"];

function App() {
  const [grupo, setGrupo] = useState("DAW1");
  const [listaAlumnos, setListaAlumnos] = useState(alumnosIniciales);

  function eliminarAlumno(id) {
    const nuevaLista = listaAlumnos.filter((alumno) => alumno.id !== id);
    setListaAlumnos(nuevaLista);
  }

  function añadirAlumno() {

    const nombreCompleto = document.querySelector("#nombreApe");
    const imagen = document.querySelector("#img");

    const [nombre, restoApellidos] = nombreCompleto;

    const nuevoAlumno = {
      id: uuidv4(),
      nombre: nombre,
      apellidos: restoApellidos,
      urlImagen: imagen,
      grupo: grupo
    };

    setListaAlumnos([listaAlumnos, nuevoAlumno]);
  }

  const alumnosFiltrados = listaAlumnos.filter((alumno) => alumno.grupo === grupo);

  return (
    <div>
      <h1>{grupo}</h1>
      <form action="">
        <label htmlFor="">Imagen: </label>
        <input type="url" id='img'/>
        <label htmlFor="">Nombre: </label>
        <input type="text" id='nombreApe'/>
      </form>
      <button onClick={() => añadirAlumno()}>Añadir</button>
      <SelectorGrupo grupo={grupo} setGrupo={setGrupo} />
      <button onClick={() => console.log("Hola Caracola")}>Hola</button>
      <ListaAlumnos alumnos={alumnosFiltrados} eliminarAlumno={eliminarAlumno} />
    </div>
  );
}

export default App;