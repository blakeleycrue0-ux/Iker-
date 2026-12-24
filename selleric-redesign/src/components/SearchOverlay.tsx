import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { euro, visibleProducts } from '../commerce';
import { useDialog } from '../hooks/useDialog';
import { matches } from '../commerce/search';
import { productPath } from './ProductCard';

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const navigate = useNavigate();
  useEffect(() => { if (!open) setQuery(''); }, [open]);
  const results = visibleProducts().filter((p) => matches(p, query));

  return (
    <AnimatePresence>
      {open && (
        <div className="search-layer">
          <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div ref={ref} className="search" role="dialog" aria-modal="true" aria-label="Buscar proveedores" tabIndex={-1}
            initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <form className="search__form" role="search" onSubmit={(e) => { e.preventDefault(); if (results[0]) { navigate(productPath(results[0])); onClose(); } }}>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar categoría" aria-label="Buscar categoría" data-autofocus enterKeyHint="search" />
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar buscador"><X size={22} /></button>
            </form>
            <p className="sr-only" aria-live="polite">{results.length} resultados</p>
            <ul className="search__results">
              {results.map((p) => (
                <li key={p.id}><Link to={productPath(p)} onClick={onClose}><span>{p.shortTitle}</span><span>{euro(p.price)}</span></Link></li>
              ))}
              {!results.length && <li className="search__none">No hay ninguna categoría con «{query}».</li>}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
