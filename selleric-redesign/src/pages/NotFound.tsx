import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap legal">
      <h1 className="display">Página no encontrada</h1>
      <p>Esa dirección no existe o ya no está disponible.</p>
      <p><Link to="/proveedores" className="btn btn--solid">Ver proveedores</Link></p>
    </div>
  );
}
