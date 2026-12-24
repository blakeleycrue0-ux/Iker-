/**
 * Manifiesto de fotografía. Mientras `src` no exista se muestra un hueco
 * identificado con el encargo. Añade el archivo en public/photos y rellena
 * `src` + `credit`.
 */
export interface PhotoEntry {
  /** ruta sin sufijo: existen `${src}-800.webp` y `${src}-1600.webp` */
  src?: string;
  alt: string;
  brief: string;
  /** object-position para el recorte */
  focus?: string;
  credit?: { author?: string; source: string; license: string; url: string; more?: string[] };
}

const pexels = (id: number) => ({ source: 'Pexels', license: 'Pexels License', url: `https://www.pexels.com/photo/${id}/` });
const cover = (name: string, alt: string, ...ids: number[]) => ({ src: `/covers/${name}`, alt, brief: alt, credit: { ...pexels(ids[0]), more: ids.slice(1).map((id) => pexels(id).url) } });

/** Portadas generadas con scripts/covers.mjs (título integrado en la imagen). */
export const photos = {
  pack: cover('pack', 'Todos los proveedores: cajas de regalo negras con lazo dorado', 190930),
  accesorios: cover('accesorios', 'Accesorios: bolso y gafas de sol', 23223839, 32942848),
  perfumes: cover('perfumes', 'Perfumes: frasco negro', 8796322),
  relojes: cover('relojes', 'Relojes: reloj de pulsera metálico', 20197657),
  ropa: cover('ropa', 'Zapas y ropa: zapatilla y cazadora', 5768146, 6044143),
  tecnologia: cover('tecnologia', 'Tecnología: auriculares inalámbricos', 33298189),
  vapers: { alt: 'Categoría en borrador', brief: 'Sin portada mientras esté en borrador' },
} satisfies Record<string, PhotoEntry>;

export type PhotoKey = keyof typeof photos;
