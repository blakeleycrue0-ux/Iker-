import { useParams } from 'react-router-dom';
import { legalPages, type LegalSlug } from '../data/legal';
import NotFound from './NotFound';

export default function Legal() {
  const { slug } = useParams();
  if (!slug || !(slug in legalPages)) return <NotFound />;
  const page = legalPages[slug as LegalSlug];
  return (
    <article className="wrap legal">
      <h1 className="display">{page.title}</h1>
      <p className="pending"><strong>Por confirmar</strong> Este texto aún no está redactado. No publiques la tienda sin completarlo y revisarlo legalmente.</p>
      <h2>Debe incluir</h2>
      <ul>{page.needs.map((n) => <li key={n}>{n}</li>)}</ul>
    </article>
  );
}
