export interface FaqItem { q: string; a: string; pending?: string }

export const faq: FaqItem[] = [
  { q: '¿Qué estoy comprando?', a: 'El acceso a información de proveedores de la categoría que elijas. No compras mercancía física ni stock: eso lo acuerdas después, por tu cuenta, con cada proveedor.', pending: 'Formato exacto de la información (documento, enlace, contactos) y número de proveedores por categoría.' },
  { q: '¿Cómo recibo la información?', a: 'El método y el plazo de entrega se indicarán antes de activar la compra.', pending: 'Canal de entrega (correo, área privada o descarga) y plazo.' },
  { q: '¿Qué incluye cada categoría?', a: 'Cada ficha corresponde a una sola categoría. El pack completo reúne las categorías disponibles en el catálogo.', pending: 'Contenido detallado de cada categoría.' },
  { q: '¿Cómo funcionan los proveedores?', a: 'Son terceros independientes de Selleric. Precios, pedidos mínimos, envíos, garantías y autenticidad dependen de cada uno: compruébalos antes de hacer un pedido.', pending: 'Criterios de selección y verificación de proveedores.' },
  { q: '¿Qué métodos de pago hay?', a: 'Esta web es una demostración y no cobra. Los pagos se gestionarán en el checkout de Shopify cuando se conecte.', pending: 'Métodos activos en la tienda (tarjeta, Bizum, PayPal, Klarna…).' },
  { q: '¿Cuál es la política de reembolso?', a: 'Las condiciones deben publicarse antes de vender. Al tratarse de contenido digital, el derecho de desistimiento tiene reglas específicas.', pending: 'Política de reembolso definitiva, revisada legalmente.' },
  { q: '¿Cómo contacto con atención al cliente?', a: 'El canal de contacto se publicará aquí.', pending: 'Correo o teléfono de atención y horario.' },
];
