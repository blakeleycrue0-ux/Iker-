import { useId, useState } from 'react';
import { motion } from 'motion/react';
import type { FaqItem } from '../data/faq';

export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button type="button" id={`${id}-b${i}`} aria-expanded={isOpen} aria-controls={`${id}-p${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span>{item.q}</span><span className="accordion__sign" aria-hidden />
              </button>
            </h3>
            <motion.div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className="accordion__panel" inert={!isOpen}
              initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <div className="accordion__content">
                <p>{item.a}</p>
                {item.pending && <p className="pending"><strong>Por confirmar</strong> {item.pending}</p>}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
