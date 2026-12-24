export const legalPages = {
  'aviso-legal': { title: 'Aviso legal', needs: ['Titular o razón social', 'NIF/CIF', 'Domicilio', 'Correo de contacto', 'Datos registrales si procede'] },
  privacidad: { title: 'Política de privacidad', needs: ['Responsable del tratamiento', 'Finalidades y base jurídica', 'Encargados (Shopify, correo, analítica)', 'Plazos de conservación', 'Cómo ejercer tus derechos'] },
  terminos: { title: 'Términos del servicio', needs: ['Descripción exacta del producto digital', 'Condiciones de entrega', 'Licencia de uso de la información', 'Limitación de responsabilidad sobre proveedores terceros'] },
  reembolsos: { title: 'Política de reembolsos', needs: ['Plazos', 'Desistimiento en contenido digital', 'Cómo solicitar un reembolso'] },
} as const;

export type LegalSlug = keyof typeof legalPages;
