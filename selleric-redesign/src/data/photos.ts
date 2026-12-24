/**
 * Manifiesto de fotografía. Mientras `src` no exista se muestra un hueco
 * identificado con el encargo. Añade el archivo en public/photos y rellena
 * `src` + `credit`.
 */
export interface PhotoEntry {
  src?: string;
  alt: string;
  brief: string;
  /** object-position para el recorte */
  focus?: string;
  credit?: { author: string; source: string; license: string; url: string };
}

export const photos = {
  pack: { alt: 'Bodegón con productos de varias categorías', brief: 'Bodegón cenital: reloj, frasco, zapatilla y auriculares' },
  accesorios: { alt: 'Bolso de piel sobre fondo neutro', brief: 'Bolso o gafas, luz lateral, fondo piedra' },
  perfumes: { alt: 'Frasco de perfume de cristal sin etiqueta', brief: 'Frasco sin marca, sombra dura, fondo crema' },
  relojes: { alt: 'Reloj de pulsera en primer plano', brief: 'Reloj sin marca visible, fondo gris' },
  ropa: { alt: 'Prendas y calzado en composición de estudio', brief: 'Zapatilla o prenda doblada, sin logotipos' },
  tecnologia: { alt: 'Auriculares sobre fondo neutro', brief: 'Auriculares sin marca, fondo claro' },
  vapers: { alt: 'Categoría en borrador', brief: 'Sin fotografía mientras esté en borrador' },
} satisfies Record<string, PhotoEntry>;

export type PhotoKey = keyof typeof photos;
