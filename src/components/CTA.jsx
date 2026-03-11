import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section
      className="relative py-28 md:py-40 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1920&q=80)' }}
      />
      <div className="absolute inset-0 bg-[#1A1A1A]/85" />

      {/* Decorative top line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/60 to-transparent origin-center"
      />

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase mb-6"
        >
          ¿Lista para el cambio?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-heading text-[#F8F5F0] leading-tight mb-6"
          style={{ fontFamily: 'Marcellus, serif' }}
        >
          Tu mejor versión
          <br />
          te espera aquí.
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-16 h-px bg-[#C9A96E] mx-auto mb-6 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#E8E4DF]/70 mb-10 leading-relaxed"
          style={{ lineHeight: 1.9 }}
        >
          Visítanos en Marcello Beauty Salon y descubre por qué nuestros clientes
          dicen que "desde que lo conocieron, no lo cambian."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contacto"
            className="px-12 py-4 bg-[#C9A96E] text-[#1A1A1A] text-xs tracking-[0.25em] uppercase font-medium hover:bg-[#E2C99A] transition-colors duration-300"
          >
            Visítanos
          </a>
          <a
            href="#servicios"
            className="px-12 py-4 border border-[#F8F5F0]/30 text-[#F8F5F0]/70 text-xs tracking-[0.25em] uppercase font-light hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
          >
            Ver Servicios
          </a>
        </motion.div>
      </div>

      {/* Decorative bottom line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/60 to-transparent origin-center"
      />
    </section>
  )
}
