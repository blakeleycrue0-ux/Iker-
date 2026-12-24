import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '../cart/CartContext';
import { euro } from '../commerce';
import { useDialog } from '../hooks/useDialog';
import { Photo } from './Photo';
import { productPath } from './ProductCard';

const ease = [0.22, 1, 0.36, 1] as const;

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, count, setQuantity, remove } = useCart();
  const [notice, setNotice] = useState(false);
  const close = () => { setOpen(false); setNotice(false); };
  const ref = useDialog<HTMLElement>(open, close);
  const overlap = lines.some((l) => l.id === 'pack') && lines.length > 1;

  return (
    <AnimatePresence>
      {open && (
        <div className="drawer-layer">
          <motion.div className="scrim" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside ref={ref} className="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabIndex={-1}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.55, ease }}
            drag="x" dragDirectionLock dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 0, right: 0.6 }}
            onDragEnd={(_, info) => (info.offset.x > 110 || info.velocity.x > 600) && close()}>
            <header className="drawer__head">
              <h2 id="cart-title">Carrito <span className="drawer__count">({count})</span></h2>
              <button type="button" className="icon-btn" onClick={close} aria-label="Cerrar carrito" data-autofocus><X size={20} /></button>
            </header>

            {lines.length === 0 ? (
              <div className="drawer__empty">
                <p>Todavía no has elegido ninguna categoría.</p>
                <Link to="/proveedores" className="btn btn--solid" onClick={close}>Ver proveedores</Link>
              </div>
            ) : (
              <>
                <ul className="drawer__lines">
                  <AnimatePresence initial={false}>
                    {lines.map(({ product, quantity }) => (
                      <motion.li key={product.id} layout initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease }}>
                        <Link to={productPath(product)} onClick={close} className="line-item__media" tabIndex={-1} aria-hidden="true"><Photo name={product.photo} decorative /></Link>
                        <div className="line-item__body">
                          <Link to={productPath(product)} onClick={close} className="line-item__title">{product.shortTitle}</Link>
                          <span className="line-item__unit">{euro(product.price)}</span>
                          <div className="qty" role="group" aria-label={`Cantidad de ${product.shortTitle}`}>
                            <button type="button" onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Quitar una unidad"><Minus size={14} /></button>
                            <output aria-live="polite">{quantity}</output>
                            <button type="button" onClick={() => setQuantity(product.id, quantity + 1)} disabled={quantity >= 9} aria-label="Añadir una unidad"><Plus size={14} /></button>
                          </div>
                        </div>
                        <div className="line-item__end">
                          <strong>{euro(product.price * quantity)}</strong>
                          <button type="button" className="text-btn" onClick={() => remove(product.id)} aria-label={`Eliminar ${product.title}`}>Eliminar</button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <footer className="drawer__foot">
                  {overlap && <p className="drawer__hint">El pack completo puede incluir categorías que también has añadido sueltas. Revísalo antes de pagar.</p>}
                  <div className="drawer__total"><span>Subtotal</span><strong data-testid="subtotal">{euro(subtotal)}</strong></div>
                  <button type="button" className="btn btn--accent btn--block" onClick={() => setNotice(true)}>Finalizar compra</button>
                  <p className={`drawer__demo ${notice ? 'is-active' : ''}`} role="status">
                    {notice ? 'No se ha realizado ningún cargo. El checkout se activará al conectar la tienda con Shopify.' : 'Demostración: el checkout todavía no está operativo.'}
                  </p>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
