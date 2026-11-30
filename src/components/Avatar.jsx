export function Avatar(props) {
  return <img src={props.urlImagen} alt={`Retrat de ${props.nombre}`} className="Imagen" />;
}