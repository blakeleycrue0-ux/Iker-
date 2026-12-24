import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../cart/CartContext';
import { useDialog } from '../hooks/useDialog';
import { SearchOverlay } from './SearchOverlay';
import { Wordmark } from './Wordmark';

const links = [
  { to: '/proveedores', label: 'Proveedores' },
  { to: '/proveedores/pack-completo', label: 'Pack completo' },
  { to: '/#como-funciona', label: 'Cómo funciona' },
  { to: '/#preguntas', label: 'Preguntas frecuentes' },
];
const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const { count, setOpen } = useCart();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { pathname, hash } = useLocation();
  const menuRef = useDialog<HTMLDivElement>(menu, () => setMenu(false));

  useEffect(() => { setMenu(false); setSearch(false); }, [pathname, hash]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 240); last = y; }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`} onFocus={() => setHidden(false)}>
        <div className="header__inner">
          <button type="button" className="icon-btn header__burger" aria-label="Abrir menú" aria-expanded={menu} onClick={() => setMenu(true)}><Menu size={22} /></button>
          <Link to="/" className="header__brand" aria-label="Selleric, inicio" onClick={() => window.scrollTo({ top: 0 })}><Wordmark /></Link>
          <nav className="header__nav" aria-label="Principal">
            {links.map((l) => <Link key={l.to} to={l.to} className="navlink" aria-current={pathname === l.to ? 'page' : undefined}>{l.label}</Link>)}
          </nav>
          <div className="header__actions">
            <button type="button" className="icon-btn" aria-label="Buscar" onClick={() => setSearch(true)}><Search size={20} /></button>
            <button type="button" className="icon-btn cart-btn" aria-label={`Abrir carrito, ${count} artículos`} onClick={() => setOpen(true)}>
              <ShoppingBag size={20} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span key={count} className="cart-btn__badge" data-testid="badge" initial={{ scale: 0.3 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}>{count}</motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div ref={menuRef} className="menu" role="dialog" aria-modal="true" aria-label="Menú" tabIndex={-1}
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease }}>
            <div className="menu__head">
              <Wordmark />
              <button type="button" className="icon-btn" aria-label="Cerrar menú" onClick={() => setMenu(false)} data-autofocus><X size={24} /></button>
            </div>
            <nav aria-label="Menú móvil">
              {links.map((l, i) => (
                <div className="menu__row" key={l.to}>
                  <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}>
                    <Link to={l.to} onClick={() => setMenu(false)}>{l.label}</Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <p className="menu__foot">Demostración. El checkout todavía no está operativo.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
