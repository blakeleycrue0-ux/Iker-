import type { Product } from './types';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

const synonyms: Record<string, string> = {
  accesorios: 'bolsos mochilas gafas complementos',
  perfumes: 'fragancias colonia belleza',
  relojes: 'reloj',
  ropa: 'zapatillas sneakers moda calzado',
  tecnologia: 'auriculares audio electronica',
  pack: 'todos completo',
};

export function matches(p: Product, query: string) {
  const haystack = norm(`${p.title} ${p.summary} ${synonyms[p.id] ?? ''}`);
  return norm(query).split(/\s+/).filter(Boolean).every((w) => haystack.includes(w));
}
