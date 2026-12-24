import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartProvider } from './cart/CartContext';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { findByHandle } from './commerce';
import { legalPages, type LegalSlug } from './data/legal';
import Catalog from './pages/Catalog';
import Home from './pages/Home';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import Product from './pages/Product';

function titleFor(path: string) {
  const [, section, slug] = path.split('/');
  if (!section) return 'Selleric — Proveedores para tu negocio de reventa';
  if (section === 'proveedores') return `${slug ? findByHandle(slug)?.title ?? 'No encontrado' : 'Proveedores'} — Selleric`;
  return `${legalPages[slug as LegalSlug]?.title ?? 'No encontrado'} — Selleric`;
}

ScrollTrigger.clearScrollMemory('manual');
const positions = new Map<string, number>();

/** Tras cada navegación, cuando la página ya está montada: ancla, posición guardada (atrás) o arriba. */
function useScrollRestore() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const lastPath = useRef(pathname);
  const pending = useRef(false);
  const current = useRef(key);

  useEffect(() => {
    // mientras la página anterior sigue en pantalla no se guarda nada
    const save = () => { if (!pending.current) positions.set(current.current, window.scrollY); };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, []);

  const jump = () => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'auto' });
    } else window.scrollTo(0, type === 'POP' ? positions.get(key) ?? 0 : 0);
  };

  useEffect(() => {
    document.title = titleFor(pathname);
    current.current = key;
    if (lastPath.current !== pathname) { pending.current = true; lastPath.current = pathname; }
    else if (hash) jump();
  }, [pathname, hash, key]);

  return () => {
    ScrollTrigger.refresh();
    if (pending.current || hash) jump();
    pending.current = false;
  };
}

export default function App() {
  const location = useLocation();
  const onEntered = useScrollRestore();

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido" tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }} onAnimationStart={(d) => { if ((d as { opacity: number }).opacity === 1) onEntered(); }}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/proveedores" element={<Catalog />} />
                <Route path="/proveedores/:handle" element={<Product />} />
                <Route path="/legal/:slug" element={<Legal />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <CartDrawer />
      </CartProvider>
    </MotionConfig>
  );
}
