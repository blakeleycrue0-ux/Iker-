import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { euro, showDrafts } from '../commerce';
import type { Product } from '../commerce/types';
import { AddButton } from './AddButton';
import { Photo } from './Photo';

export const productPath = (p: Product) => `/proveedores/${p.handle}${showDrafts() ? '?borradores=1' : ''}`;

export function ProductCard({ product, feature = false, headingLevel: H = 'h3' }: { product: Product; feature?: boolean; headingLevel?: 'h2' | 'h3' }) {
  return (
    <article className={`card ${feature ? 'card--feature' : ''} card--${product.id}`}>
      <Link to={productPath(product)} className="card__media" tabIndex={-1} aria-hidden="true">
        <div data-mask><Photo name={product.photo} decorative sizes={feature ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 600px) 60vw, 33vw'} /></div>
        <span className="card__view">Ver ficha <ArrowUpRight size={15} aria-hidden /></span>
      </Link>
      <div className="card__body">
        <span className="card__ref">{product.ref}</span>
        <H className="card__title"><Link to={productPath(product)}>{feature ? product.title : product.shortTitle}</Link></H>
        <p className="card__price">{euro(product.price)}</p>
        <p className="card__summary">{product.summary}</p>
        <div className="card__actions">
          <AddButton product={product} variant={feature ? 'solid' : 'accent'} />
        </div>
      </div>
    </article>
  );
}
