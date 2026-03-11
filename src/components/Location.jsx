import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdLocationOn, MdAccessTime } from 'react-icons/md'

export default function Location() {
  return (
    <section id="contacto" className="bg-[#F8F5F0] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase mb-4"
          >
            Encuéntranos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading text-[#1A1A1A] mb-4"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            Ubicación & Horarios
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-px bg-[#C9A96E] mx-auto origin-center"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <MdLocationOn className="text-[#C9A96E] text-xl" />
              </div>
              <div>
                <p className="font-heading text-[#1A1A1A] mb-1" style={{ fontFamily: 'Marcellus, serif' }}>
                  Dirección
                </p>
                <p className="text-[#2D2D2D]/70 text-sm leading-relaxed">
                  Panamá, Provincia de Panamá<br />
                  <span className="text-[#2D2D2D]/50 text-xs">Contáctanos para la dirección exacta</span>
                </p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-xs text-[#C9A96E] tracking-widest uppercase border-b border-[#C9A96E]/40 hover:border-[#C9A96E] transition-colors duration-300"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-[#C9A96E]/10" />

            {/* Hours */}
            <div className="flex gap-4">
              <div className="mt-1 flex-shrink-0">
                <MdAccessTime className="text-[#C9A96E] text-xl" />
              </div>
              <div className="flex-1">
                <p className="font-heading text-[#1A1A1A] mb-4" style={{ fontFamily: 'Marcellus, serif' }}>
                  Horarios
                </p>
                <div className="space-y-2">
                  {siteConfig.hours.map((h) => (
                    <div key={h.day} className="flex justify-between items-center">
                      <span className="text-[#2D2D2D]/60 text-sm">{h.day}</span>
                      <span className="text-[#1A1A1A] text-sm font-medium">{h.time}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[#2D2D2D]/50 text-xs leading-relaxed">
                  * Contáctanos directamente para confirmar disponibilidad y hacer tu cita.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-[#C9A96E]/10" />

            {/* Note about contact */}
            <div className="bg-[#1A1A1A] p-6">
              <p className="font-heading text-[#C9A96E] mb-2" style={{ fontFamily: 'Marcellus, serif' }}>
                ¿Cómo contactarnos?
              </p>
              <p className="text-[#E8E4DF]/70 text-sm leading-relaxed">
                Visítanos directamente en nuestro salón o encuéntranos en Google Maps
                buscando "Marcello Beauty Salon Panamá".
              </p>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-6 py-3 bg-[#C9A96E] text-[#1A1A1A] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#E2C99A] transition-colors duration-300"
              >
                Cómo Llegar
              </a>
            </div>
          </motion.div>

          {/* Map embed area */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <iframe
                title="Marcello Beauty Salon ubicación"
                src="https://maps.google.com/maps?q=2GVR%2BJCX+Panama&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', inset: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Gold bottom accent */}
            <div className="h-1 bg-gradient-to-r from-[#C9A96E] to-[#E2C99A]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
