import { Link } from 'react-router-dom';
import { activeProducts } from '../commerce';
import { legalPages } from '../data/legal';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__cols">
          <nav aria-label="Proveedores">
            <h2>Proveedores</h2>
            {activeProducts.map((p) => <Link key={p.id} to={`/proveedores/${p.handle}`}>{p.shortTitle}</Link>)}
          </nav>
          <nav aria-label="Ayuda">
            <h2>Ayuda</h2>
            <Link to="/#como-funciona">Cómo funciona</Link>
            <Link to="/#preguntas">Preguntas frecuentes</Link>
          </nav>
          <nav aria-label="Legal">
            <h2>Legal</h2>
            {Object.entries(legalPages).map(([slug, p]) => <Link key={slug} to={`/legal/${slug}`}>{p.title}</Link>)}
          </nav>
          <div>
            <h2>Contacto</h2>
            <p className="footer__muted">Canal de atención pendiente de confirmar.</p>
          </div>
        </div>
        <div className="footer__mark"><Wordmark /></div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Selleric</span>
          <span>Demostración de diseño · No se realizan ventas</span>
        </div>
      </div>
    </footer>
  );
}
