import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-[#C9A96E]' : 'text-[#C9A96E]/20'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="bg-[#F8F5F0] py-24 md:py-32">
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
            Lo Que Dicen
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading text-[#1A1A1A] mb-4"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            Nuestros Clientes
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-px bg-[#C9A96E] mx-auto mb-4 origin-center"
          />
          {/* Overall rating */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mt-2"
          >
            <span className="text-4xl font-heading text-[#1A1A1A]" style={{ fontFamily: 'Marcellus, serif' }}>{siteConfig.rating}</span>
            <div>
              <StarRating rating={5} />
              <p className="text-[#2D2D2D]/50 text-xs mt-1 tracking-widest">en Google Reviews</p>
            </div>
          </motion.div>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-white p-8 shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              {/* Large quotation mark */}
              <div
                className="absolute top-4 right-6 text-7xl text-[#C9A96E]/10 font-serif leading-none select-none group-hover:text-[#C9A96E]/20 transition-colors duration-300"
                aria-hidden="true"
              >
                "
              </div>

              {/* Stars */}
              <div className="mb-5">
                <StarRating rating={review.rating} />
              </div>

              {/* Review text */}
              <p
                className="text-[#2D2D2D]/80 text-sm leading-relaxed mb-6 relative z-10"
                style={{ lineHeight: 1.9 }}
              >
                "{review.text}"
              </p>

              {/* Gold divider */}
              <div className="w-8 h-px bg-[#C9A96E]/40 mb-5" />

              {/* Reviewer name */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A96E]/20 flex items-center justify-center">
                  <span className="text-[#C9A96E] text-sm font-heading" style={{ fontFamily: 'Marcellus, serif' }}>
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-[#1A1A1A] text-sm font-medium">{review.name}</p>
                  <p className="text-[#2D2D2D]/40 text-xs tracking-widest">Google Review</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
