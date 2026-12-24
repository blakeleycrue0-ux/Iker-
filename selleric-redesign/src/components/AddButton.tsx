import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { useCart } from '../cart/CartContext';
import type { Product } from '../commerce/types';

export function AddButton({ product, variant = 'accent', openCart = false }: { product: Product; variant?: 'accent' | 'solid'; openCart?: boolean }) {
  const { add, setOpen } = useCart();
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  if (product.status === 'draft') return <span className="draft-note">Borrador · no disponible</span>;

  const onClick = () => {
    add(product.id);
    setDone(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
    if (openCart) setOpen(true);
  };

  return (
    <button type="button" className={`btn btn--${variant} add ${done ? 'is-done' : ''}`} onClick={onClick}
      aria-label={`Añadir al carrito: ${product.title}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={done ? 'done' : 'add'} className="add__label"
          initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%' }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          {done ? <>Añadido <Check size={16} aria-hidden /></> : <><span>Añadir<span className="add__long"> al carrito</span></span> <Plus size={16} aria-hidden /></>}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">{done ? `${product.title} añadido al carrito` : ''}</span>
    </button>
  );
}
