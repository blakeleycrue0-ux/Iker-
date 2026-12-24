import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { activeProducts } from '../commerce';
import type { CartLine, Product } from '../commerce/types';

const KEY = 'selleric.cart.v1';
const MAX = 9;

interface Cart {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string) => void;
  setQuantity: (id: string, q: number) => void;
  remove: (id: string) => void;
}

const Ctx = createContext<Cart | null>(null);

/** Descarta datos corruptos, borradores y productos que ya no existen. */
function sanitize(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (l): l is CartLine =>
      !!l && activeProducts.some((p) => p.id === l.id) && Number.isInteger(l.quantity) && l.quantity > 0 && l.quantity <= MAX,
  );
}

function load(): CartLine[] {
  try { return sanitize(JSON.parse(localStorage.getItem(KEY) ?? '[]')); } catch { return []; }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(raw)); } catch { /* modo privado */ }
  }, [raw]);

  useEffect(() => {
    const sync = (e: StorageEvent) => e.key === KEY && setRaw(load());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const add = useCallback((id: string) => {
    if (!activeProducts.some((p) => p.id === id)) return;
    setRaw((c) =>
      c.some((l) => l.id === id)
        ? c.map((l) => (l.id === id ? { ...l, quantity: Math.min(MAX, l.quantity + 1) } : l))
        : [...c, { id, quantity: 1 }],
    );
  }, []);
  const setQuantity = useCallback((id: string, q: number) => {
    setRaw((c) => (q <= 0 ? c.filter((l) => l.id !== id) : c.map((l) => (l.id === id ? { ...l, quantity: Math.min(MAX, q) } : l))));
  }, []);
  const remove = useCallback((id: string) => setRaw((c) => c.filter((l) => l.id !== id)), []);

  const value = useMemo<Cart>(() => {
    const lines = raw.map((l) => ({ ...l, product: activeProducts.find((p) => p.id === l.id)! }));
    return {
      lines, open, setOpen, add, setQuantity, remove,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.quantity * l.product.price, 0),
    };
  }, [raw, open, add, setQuantity, remove]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart fuera de CartProvider');
  return c;
}
