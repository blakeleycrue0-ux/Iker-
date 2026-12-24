import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { activeProducts, euro, visibleProducts } from '../commerce';
import { faq } from '../data/faq';
import { Accordion } from '../components/Accordion';
import { AddButton } from '../components/AddButton';
import { Lines } from '../components/Lines';
import { Magnetic } from '../components/Magnetic';
import { Photo } from '../components/Photo';
import { ProductCard, productPath } from '../components/ProductCard';
import { useScrollMotion } from '../hooks/useScrollMotion';

const byId = (id: string) => activeProducts.find((p) => p.id === id)!;

const steps = [
  { title: 'Elige una categoría', text: 'Decide qué quieres revender. Cada categoría tiene su ficha y su precio; el pack las reúne todas.' },
  { title: 'Compra el acceso al proveedor', text: 'Añádelo al carrito y completa el pago. En esta demostración el pago todavía no está activo.' },
  { title: 'Consulta la información adquirida', text: 'Revisa condiciones, mínimos y envíos con cada proveedor antes de hacer tu primer pedido.' },
];

function HeroFigure({ id, className, parallax, priority }: { id: string; className: string; parallax: number; priority?: boolean }) {
  const p = byId(id);
  return (
    <figure className={`hero__figure ${className}`} data-parallax={parallax}>
      <Link to={productPath(p)} aria-label={`${p.title}, ${euro(p.price)}`}>
        <div className="hero__reveal"><Photo name={p.photo} priority={priority} decorative sizes="(max-width: 800px) 60vw, 30vw" /></div>
        <figcaption><span>{p.ref}</span><span>{p.shortTitle}</span><span>{euro(p.price)}</span></figcaption>
      </Link>
    </figure>
  );
}

export default function Home() {
  const scope = useRef<HTMLDivElement>(null);
  useScrollMotion(scope);
  const pack = byId('pack');
  const rest = visibleProducts().filter((p) => p.id !== 'pack');

  return (
    <div ref={scope}>
      <section className="hero wrap">
        <h1 className="hero__title">
          <Lines lines={['Tu próximo', 'negocio', 'empieza', <em>aquí.</em>]} />
        </h1>
        <div className="hero__intro">
          <p>Descubre proveedores y nuevas oportunidades para construir tu negocio de reventa.</p>
          <div className="hero__ctas">
            <Magnetic><Link to="/proveedores" className="btn btn--solid">Explorar proveedores <ArrowUpRight size={17} aria-hidden /></Link></Magnetic>
            <a href="#pack" className="btn btn--text">Descubrir el pack completo <ArrowDown size={16} aria-hidden /></a>
          </div>
        </div>
        <div className="hero__stage">
          <HeroFigure id="perfumes" className="hero__figure--a" parallax={-6} priority />
          <HeroFigure id="relojes" className="hero__figure--b" parallax={10} priority />
          <HeroFigure id="ropa" className="hero__figure--c" parallax={-14} />
        </div>
      </section>

      <nav className="ticker wrap" aria-label="Categorías">
        {rest.map((p) => <Link key={p.id} to={productPath(p)}><span>{p.shortTitle}</span><span>{euro(p.price)}</span></Link>)}
      </nav>

      <section className="section wrap" id="proveedores" aria-labelledby="catalogo-title">
        <header className="section__head">
          <h2 id="catalogo-title" className="display" data-lines><Lines lines={['Elige por dónde', 'empezar']} /></h2>
          <div className="section__aside" data-rise>
            <p>Compra solo la categoría que vas a trabajar, o todas juntas.</p>
            <Link to="/proveedores" className="navlink">Ver catálogo completo</Link>
          </div>
        </header>
        <div className={`grid ${rest.length === 5 ? 'grid--banner' : ''}`}>
          <ProductCard product={pack} feature />
          {rest.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="how" id="como-funciona" aria-labelledby="how-title">
        <div className="wrap how__inner">
          <header className="how__head">
            <h2 id="how-title" className="display" data-lines><Lines lines={['Cómo', 'funciona']} /></h2>
          </header>
          <ol className="how__steps">
            {steps.map((s, i) => (
              <li key={s.title} data-rise>
                <span className="how__num" aria-hidden>{i + 1}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="campaign" id="pack" aria-labelledby="pack-title">
        <div className="wrap campaign__inner">
          <h2 id="pack-title" className="campaign__title" data-lines><Lines lines={['Todo el', 'catálogo.']} /></h2>
          <div className="campaign__photo" data-mask><Photo name="pack" sizes="(max-width: 920px) 100vw, 50vw" /></div>
          <ul className="campaign__index" data-rise>
            {pack.includes!.map((n, i) => <li key={n}><span>{String(i + 1).padStart(2, '0')}</span>{n}</li>)}
          </ul>
          <div className="campaign__buy" data-rise>
            <p className="campaign__price">{euro(pack.price)}</p>
            <p>{pack.title}. Una sola compra para no tener que elegir.</p>
            <div className="campaign__actions">
              <AddButton product={pack} variant="solid" openCart />
              <Link to={productPath(pack)} className="btn btn--text">Ver detalles <ArrowUpRight size={16} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap faq" id="preguntas" aria-labelledby="faq-title">
        <header>
          <h2 id="faq-title" className="display" data-lines><Lines lines={['Preguntas', 'frecuentes']} /></h2>
        </header>
        <Accordion items={faq} />
      </section>
    </div>
  );
}
