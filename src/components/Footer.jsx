import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#111111] border-t border-[#C9A96E]/10">
      {/* Top decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/logo.jpg"
                alt="Marcello Beauty Salon"
                className="w-10 h-10 rounded-full object-cover ring-1 ring-[#C9A96E]/40"
              />
              <span
                className="font-heading text-[#F8F5F0] tracking-widest"
                style={{ fontFamily: 'Marcellus, serif', letterSpacing: '0.15em' }}
              >
                MARCELLO
              </span>
            </div>
            <p className="text-[#E8E4DF]/50 text-sm leading-relaxed mb-4" style={{ lineHeight: 1.8 }}>
              Tu salón de confianza en Panamá. Arte, calidad y calidez en cada visita.
            </p>
            {/* Stars */}
            <div className="flex gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-[#C9A96E]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-[#E8E4DF]/40 text-xs ml-2">4.9 en Google</span>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p
              className="text-[#C9A96E] text-xs tracking-[0.25em] uppercase mb-6"
              style={{ letterSpacing: '0.2em' }}
            >
              Navegación
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E8E4DF]/50 text-sm hover:text-[#C9A96E] transition-colors duration-300 tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p
              className="text-[#C9A96E] text-xs tracking-[0.25em] uppercase mb-6"
              style={{ letterSpacing: '0.2em' }}
            >
              Información
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 text-[#E8E4DF]/50">
                <span className="text-[#C9A96E]">📍</span>
                <span>Panamá, Provincia de Panamá</span>
              </li>
              <li className="flex gap-3 text-[#E8E4DF]/50">
                <span className="text-[#C9A96E]">🕐</span>
                <span>Consultar disponibilidad</span>
              </li>
              <li>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C9A96E] text-xs tracking-widest uppercase border-b border-[#C9A96E]/30 hover:border-[#C9A96E] transition-colors duration-300"
                >
                  Ver en Google Maps →
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C9A96E]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#E8E4DF]/30 text-xs">
            © {year} Marcello Beauty Salon. Todos los derechos reservados.
          </p>
          <p className="text-[#E8E4DF]/30 text-xs text-center md:text-right">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A96E]/70 hover:text-[#C9A96E] transition-colors duration-300"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
