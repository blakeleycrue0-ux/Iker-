# Pendiente de confirmar por el propietario

## Comercial
- [ ] Qué recibe exactamente el comprador (formato, nº de proveedores por categoría).
- [ ] Método y plazo de entrega.
- [ ] Contenido del pack: ¿incluye vapers? La demo lista cinco categorías, sin vapers.
- [ ] Precios finales y si incluyen IVA.
- [ ] Métodos de pago activos.
- [ ] Política de reembolso y desistimiento (contenido digital).
- [ ] Criterios de verificación de proveedores. Importante: comprobar que venden producto auténtico, no réplicas ni falsificaciones.
- [ ] Vapers: revisión legal antes de publicar.
- [ ] Cantidad: al ser un acceso digital, quizá convenga limitarla a 1 (ahora, máximo 9).

## Datos de empresa y legal
- [ ] Titular, NIF/CIF, domicilio, correo de contacto, horario.
- [ ] Aviso legal, privacidad, términos, reembolsos.
- [ ] Cookies: la demo no usa analítica ni cookies; el carrito se guarda en `localStorage`.

## Decisiones de diseño a validar
- Se han quitado los precios tachados y los porcentajes de la tienda actual: no se han inventado precios anteriores.
- Los textos descriptivos de cada categoría son una propuesta.

## Fotografía
Licencia libre para uso comercial (o fotos propias), sin marcas ni logotipos visibles, fondo neutro, luz lateral, misma temperatura de color.
Cada archivo va en `public/photos/` y se declara en `src/data/photos.ts` (`src` y `credit`).

| Clave | Encargo | Proporción | Tamaño mínimo |
|---|---|---|---|
| pack | Bodegón: reloj, frasco, zapatilla, auriculares | 4:5 | 1600×2000 |
| accesorios | Bolso o gafas, fondo piedra | 4:5 | 1200×1500 |
| perfumes | Frasco sin etiqueta, sombra dura, fondo crema | 4:5 | 1200×1500 |
| relojes | Reloj sin marca visible, fondo gris | 4:5 | 1600×2000 |
| ropa | Zapatilla o prenda doblada sin logotipos | 4:5 | 1200×1500 |
| tecnologia | Auriculares sin marca, fondo claro | 21:9 y 4:5 (sujeto centrado) | 2400×1600 |
