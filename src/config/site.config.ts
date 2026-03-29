/**
 * site.config.ts
 * 
 * Configuración centralizada del sitio.
 * Lee variables de entorno con fallbacks seguros.
 * Principio: Single Source of Truth para datos sensibles y constantes globales.
 */

/** Número de WhatsApp leído desde env, con fallback vacío */
export function getWhatsAppNumber(): string {
  return import.meta.env.VITE_WHATSAPP_NUMBER ?? '';
}

/** URL canónica del sitio */
export function getSiteUrl(): string {
  return import.meta.env.VITE_SITE_URL ?? 'https://tecnostore.vercel.app';
}

/** Metadatos SEO por defecto */
export const DEFAULT_SEO = {
  siteName: 'TecnoStore',
  titleSuffix: ' | TecnoStore — Santa Lucía del Tuy',
  defaultTitle: 'TecnoStore | Accesorios Validados por Técnico — Santa Lucía del Tuy',
  defaultDescription:
    'Accesorios para dispositivos móviles validados térmicamente por técnico especializado. Cargadores, cables, audífonos con garantía de 15 días. Entregas en Santa Lucía, Charallave, Cúa y Valles del Tuy.',
  defaultOgImage: '/mesa-tecnica.jpg',
  locale: 'es_VE',
  geoRegion: 'VE-MI',
  geoPlacename: 'Santa Lucía del Tuy, Miranda, Venezuela',
  geoPosition: '10.2533;-66.6597',
} as const;

/** Colores de la marca para referencia programática */
export const BRAND_COLORS = {
  primary: '#3b82f6',       // blue-500
  primaryDark: '#1e40af',   // blue-800
  accent: '#f59e0b',        // amber-500
  success: '#10b981',       // emerald-500
  background: '#020617',    // slate-950
  surface: '#0f172a',       // slate-900
} as const;
