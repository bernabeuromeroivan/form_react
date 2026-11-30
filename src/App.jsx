import './App.css';
import { useState } from 'react';
import { ListaAlumnos } from './components/ListaAlumnos.jsx';
import { SelectorGrupo } from './components/SelectorGrupo.jsx';

export const alumnos = [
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
  }
];

export const grupos = ["DAW1", "DAW2", "ARI1"];

function App() {
  const [grupo, setGrupo] = useState("DAW1");
  const alumnosFiltrados = alumnos.filter((alumno) => alumno.grupo === grupo);

  return (
    <div>
      <h1>{grupo}</h1>
      <SelectorGrupo grupo={grupo} setGrupo={setGrupo} />
      <button onClick={() => console.log("Hola Caracola")}>Hola</button>
      <ListaAlumnos alumnos={alumnosFiltrados} />
    </div>
  );
}

export default App;