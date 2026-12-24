import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGroup, motion } from 'motion/react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { euro, visibleProducts } from '../commerce';
import { matches } from '../commerce/search';
import type { Group } from '../commerce/types';
import { AddButton } from '../components/AddButton';
import { Lines } from '../components/Lines';
import { Photo } from '../components/Photo';
import { ProductCard, productPath } from '../components/ProductCard';
import { useScrollMotion } from '../hooks/useScrollMotion';

const filters: { id: 'todo' | Group; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'pack', label: 'Pack' },
  { id: 'moda', label: 'Moda y accesorios' },
  { id: 'fragancia', label: 'Perfumes' },
  { id: 'tecnologia', label: 'Tecnología' },
];

export default function Catalog() {
  const scope = useRef<HTMLDivElement>(null);
  useScrollMotion(scope);
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const group = params.get('categoria') ?? 'todo';
  const view = params.get('vista') === 'lista' ? 'lista' : 'cuadricula';
  const set = (key: string, value: string) =>
    setParams((p) => { if (value) p.set(key, value); else p.delete(key); return p; }, { replace: true, preventScrollReset: true });

  const results = visibleProducts().filter((p) => (group === 'todo' || p.group === group) && matches(p, q));

  return (
    <div ref={scope} className="wrap catalog">
      <h1 className="display display--xl" data-lines><Lines lines={['Proveedores']} /></h1>
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filtrar por categoría">
          {filters.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={group === f.id} onClick={() => set('categoria', f.id === 'todo' ? '' : f.id)}>{f.label}</button>
          ))}
        </div>
        <label className="field">
          <Search size={17} aria-hidden />
          <span className="sr-only">Buscar en el catálogo</span>
          <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Buscar" />
        </label>
        <div className="view" role="group" aria-label="Vista">
          <button type="button" className="icon-btn" aria-pressed={view === 'cuadricula'} aria-label="Ver en cuadrícula" onClick={() => set('vista', '')}><LayoutGrid size={18} /></button>
          <button type="button" className="icon-btn" aria-pressed={view === 'lista'} aria-label="Ver en lista" onClick={() => set('vista', 'lista')}><List size={18} /></button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{results.length} resultados</p>

      {!results.length ? (
        <div className="empty">
          <p>No hay categorías que coincidan.</p>
          <button type="button" className="btn btn--line" onClick={() => setParams({}, { replace: true })}>Quitar filtros</button>
        </div>
      ) : view === 'lista' ? (
        <ul className="rows">
          {results.map((p) => (
            <li key={p.id} className="row">
              <Link to={productPath(p)} className="row__media" tabIndex={-1} aria-hidden="true"><Photo name={p.photo} decorative /></Link>
              <span className="card__ref">{p.ref}</span>
              <h2><Link to={productPath(p)}>{p.shortTitle}</Link></h2>
              <p>{p.summary}</p>
              <strong>{euro(p.price)}</strong>
              <AddButton product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <LayoutGroup>
          <div className={`grid grid--catalog ${group === 'todo' && !q ? (results.length === 6 ? 'grid--banner' : '') : 'grid--filtered'}`}>
            {results.map((p) => (
              <motion.div layout="position" key={p.id} className={`grid__cell ${p.id === 'pack' ? 'grid__cell--feature' : ''}`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <ProductCard product={p} feature={p.id === 'pack'} headingLevel="h2" />
              </motion.div>
            ))}
          </div>
        </LayoutGroup>
      )}
    </div>
  );
}
