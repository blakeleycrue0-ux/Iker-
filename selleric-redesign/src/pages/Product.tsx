import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { activeProducts, euro, findByHandle } from '../commerce';
import { faq } from '../data/faq';
import { Accordion } from '../components/Accordion';
import { AddButton } from '../components/AddButton';
import { Lines } from '../components/Lines';
import { Photo } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';
import { useScrollMotion } from '../hooks/useScrollMotion';
import NotFound from './NotFound';

export default function Product() {
  const { handle } = useParams();
  const scope = useRef<HTMLDivElement>(null);
  useScrollMotion(scope);
  const product = findByHandle(handle);
  if (!product) return <NotFound />;
  const related = activeProducts.filter((p) => p.id !== product.id && p.id !== 'pack').slice(0, 4);
  const isPack = product.id === 'pack';

  return (
    <div ref={scope}>
      <article className="pdp wrap">
        <div className="pdp__media">
          <div data-mask><Photo name={product.photo} priority sizes="(max-width: 900px) 100vw, 55vw" /></div>
        </div>
        <div className="pdp__info">
          <Link to="/proveedores" className="back"><ArrowLeft size={16} aria-hidden /> Proveedores</Link>
          {product.status === 'draft' && <p className="draft-note">Vista previa de borrador. No está publicado ni a la venta.</p>}
          <h1 data-lines><Lines lines={[isPack ? 'Pack de todos los proveedores' : product.title]} /></h1>
          <p className="pdp__price">{euro(product.price)}</p>
          <p className="pdp__summary">{product.summary}</p>
          <div className="pdp__buy"><AddButton product={product} variant="solid" openCart /></div>
          <dl className="spec">
            <div><dt>Qué es</dt><dd>Acceso a información de proveedores. No incluye mercancía.</dd></div>
            <div><dt>Categoría</dt><dd>{isPack ? product.includes!.join(', ') : product.shortTitle}</dd></div>
            <div><dt>Entrega</dt><dd><span className="tbc">Por confirmar</span></dd></div>
            <div><dt>Nº de proveedores</dt><dd><span className="tbc">Por confirmar</span></dd></div>
            <div><dt>Reembolsos</dt><dd><Link to="/legal/reembolsos">Ver política</Link></dd></div>
          </dl>
          <Accordion items={faq.slice(0, 4)} />
        </div>
      </article>

      <section className="section wrap" aria-labelledby="related">
        <header className="section__head">
          <h2 id="related" className="display">{isPack ? 'O ve por separado' : 'Otras categorías'}</h2>
          {!isPack && <Link to="/proveedores/pack-completo" className="navlink">Ver el pack completo</Link>}
        </header>
        <div className="grid grid--related">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </div>
  );
}
