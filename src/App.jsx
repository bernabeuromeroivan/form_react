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
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZai9_FpcuA9PbP7KoGX3p5JRC9dcV6dR0NCLv8ENa9PKTo60m06iP97Q&s=10',
    grupo: "DAW2"
  },
  {
    id: 6,
    nombre: 'Lamine',
    apellidos: 'Yamal',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbUizHEka0H2aOcyHLC4cEGv44zrVONsX6XmBDTM6gqw&s=10',
    grupo: "ARI1"
  },
  {
    id: 7,
    nombre: 'Pedri',
    apellidos: 'González',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrKwi40o5sgD0lyG5XYVPI48JF1aIpmxbEkzysZvJlaA&s=10',
    grupo: "ARI2"
  },
  {
    id: 8,
    nombre: 'Kylian',
    apellidos: 'Mbappé',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt0_UwtLCBgG7TPKW06mD2Ptr87S_JOaHGvQQ_A0iM1A&s=10',
    grupo: "DAW2"
  },
  {
    id: 9,
    nombre: 'Antoine',
    apellidos: 'Griezmann',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0XozwJTibaDw2JoUfntMgVUckB7HmLUZPfL0Ge1_DTw&s=10',
    grupo: "ARI2"
  },
  {
    id: 10,
    nombre: 'Robert',
    apellidos: 'Lewandowski',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBWP2nLhVCLpmXHP_-EwufOXM1c1jU03A6LlKKiBFiqQ&s=10',
    grupo: "DAW1"
  },
  {
    id: 11,
    nombre: 'Dani',
    apellidos: 'Carvajal',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPTW2cNPpLarG2VfSfelc2xBSNVFiSUXjJzx0C-LCHYw&s=10',
    grupo: "ARI1"
  },
  {
    id: 12,
    nombre: 'Rodri',
    apellidos: 'Hernández',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcDDQtbA2fYxxQLZTU5g3Jot1OWeCncpn7iUUMrm0VPw&s=10',
    grupo: "DAW2"
  },
  {
    id: 13,
    nombre: 'Gavi',
    apellidos: 'Páez',
    urlImagen: 'https://img.a.transfermarkt.technology/portrait/big/646740-1682685701.jpg?lm=4711',
    grupo: "ARI2"
  },
  {
    id: 14,
    nombre: 'Fede',
    apellidos: 'Valverde',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx4NJXmgWGbMmYeH2_V3t8b2V4YaZGBPIJB5jMBn8tWw&s=10',
    grupo: "DAW1"
  },
  {
    id: 15,
    nombre: 'Isco',
    apellidos: 'Alarcón',
    urlImagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJibqa6l1ah3CJsMq69et20_HKcdsKJhsE3kGqfL2mrw&s=10',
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
    const nombreCompleto = document.querySelector("#nombreApe").value.trim();
    const imagen = document.querySelector("#img").value.trim();

    const [nombre, ...restoApellidos] = nombreCompleto.split(" ");

    const nuevoAlumno = {
      id: uuidv4(),
      nombre: nombre,
      apellidos: restoApellidos.join(" "),
      urlImagen: imagen,
      grupo: grupo
    };

    setListaAlumnos([...listaAlumnos, nuevoAlumno]);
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