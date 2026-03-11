import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Gallery() {
  const allImages = [
    { src: siteConfig.images.gallery[0], alt: 'Interior del salón' },
    { src: siteConfig.images.gallery[1], alt: 'Corte de cabello profesional' },
    { src: siteConfig.images.gallery[2], alt: 'Peinado artístico' },
    { src: siteConfig.images.gallery[3], alt: 'Tratamiento capilar' },
    { src: siteConfig.images.gallery[4], alt: 'Estilismo completo' },
    { src: siteConfig.images.gallery[5], alt: 'Coloración de cabello' },
  ]

  return (
    <section className="bg-[#1A1A1A] py-24 md:py-32">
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
            Nuestro Trabajo
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading text-[#F8F5F0] mb-4"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            Galería
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-px bg-[#C9A96E] mx-auto origin-center"
          />
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
          {allImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={{ aspectRatio: i === 0 ? '16/9' : '4/3' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/40 transition-all duration-400 flex items-center justify-center">
                <motion.div
                  initial={false}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <div className="w-10 h-px bg-[#C9A96E]" />
                </motion.div>
              </div>

              {/* Gold border on hover */}
              <div className="absolute inset-0 border border-[#C9A96E]/0 group-hover:border-[#C9A96E]/40 transition-all duration-400 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
