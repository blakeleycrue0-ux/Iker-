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
  credit?: { author?: string; source: string; license: string; url: string };
}

const pexels = (id: number, author?: string) => ({
  author, source: 'Pexels', license: 'Pexels License', url: `https://www.pexels.com/photo/${id}/`,
});

export const photos = {
  pack: { src: '/photos/pack', alt: 'Perchero con prendas, bolso, gafas y zapatos', brief: 'Bodegón con varias categorías', credit: pexels(35033800) },
  accesorios: { src: '/photos/accesorios', alt: 'Bolso de mano trenzado sobre fondo arena', brief: 'Bolso, luz lateral', focus: '50% 70%', credit: pexels(8006405, 'Macjoy Peñaredondo') },
  perfumes: { src: '/photos/perfumes', alt: 'Frasco de perfume y su caja sobre una bandeja', brief: 'Frasco sin marca', focus: '52% 60%', credit: pexels(7670678) },
  relojes: { src: '/photos/relojes', alt: 'Reloj de acero sobre fondo blanco', brief: 'Reloj, fondo claro', credit: pexels(20197657) },
  ropa: { src: '/photos/ropa', alt: 'Prendas colgadas en un perchero negro', brief: 'Prendas sin logotipos', focus: '50% 65%', credit: pexels(36593273) },
  tecnologia: { src: '/photos/tecnologia', alt: 'Auriculares blancos sobre fondo gris claro', brief: 'Auriculares sin marca', focus: '50% 40%', credit: pexels(11199906, 'Daniel Balarezo') },
  vapers: { alt: 'Categoría en borrador', brief: 'Sin fotografía mientras esté en borrador' },
} satisfies Record<string, PhotoEntry>;

export type PhotoKey = keyof typeof photos;
