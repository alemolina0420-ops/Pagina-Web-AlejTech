/**
 * Footer.tsx
 * 
 * Footer global del sitio.
 * Extraído de LandingPage para SRP.
 * Usa <footer>, <nav>, <address> para semántica W3C.
 * Links con <Link> de react-router (SEO-friendly vs onClick+navigate).
 */

import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';
import { useProducts } from '@/contexts/ProductsContext';

export function Footer() {
  const { siteConfig } = useProducts();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-blue-400" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{siteConfig.brandName}</h3>
                <p className="text-xs text-slate-400">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm">
              Validación técnica de accesorios para dispositivos móviles.
            </p>
          </div>

          {/* Products nav */}
          <nav aria-label="Enlaces de productos">
            <h4 className="font-semibold text-white mb-4">Productos</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/productos" className="hover:text-blue-400 transition-colors">
                  Todos los productos
                </Link>
              </li>
              <li>
                <Link to="/productos" className="hover:text-blue-400 transition-colors">
                  Nuevos
                </Link>
              </li>
              <li>
                <Link to="/productos" className="hover:text-blue-400 transition-colors">
                  Populares
                </Link>
              </li>
            </ul>
          </nav>

          {/* Info nav */}
          <nav aria-label="Enlaces de información">
            <h4 className="font-semibold text-white mb-4">Información</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/garantia" className="hover:text-blue-400 transition-colors">
                  Garantía
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-blue-400 transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Ubicación y Contacto</h4>
            <address className="not-italic space-y-3 text-sm text-slate-400">
              <p className="flex items-start gap-2">
                <span className="text-blue-400 mt-0.5" aria-hidden="true">📍</span>
                <span>
                  Operamos desde <strong className="text-slate-300">Santa Lucía del Tuy</strong>, con entregas personales en{' '}
                  <strong className="text-slate-300">Charallave</strong> y{' '}
                  <strong className="text-slate-300">Santa Teresa</strong>.
                </span>
              </p>
              {siteConfig.whatsappNumber && (
                <p>{siteConfig.whatsappNumber}</p>
              )}
              <p>{siteConfig.email}</p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} {siteConfig.brandName}. {siteConfig.tagline}
          </p>
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-sm text-slate-400 shadow-sm"
            title="Ghost Signature - Sello de Validez"
          >
            <span>Sello de Garantía Técnica</span>
            <span className="text-lg drop-shadow-md pb-1 animate-pulse" aria-hidden="true">👻</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
