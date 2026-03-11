import { motion } from 'framer-motion'

const stats = [
  { value: '4.9', label: 'Calificación Google' },
  { value: '100%', label: 'Clientes Satisfechos' },
  { value: 'Familiar', label: 'Ambiente Acogedor' },
  { value: 'Panamá', label: 'Tu Salón Local' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#C9A96E] py-8">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <p
              className="text-2xl md:text-3xl font-heading text-[#1A1A1A] leading-none mb-1"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              {stat.value}
            </p>
            <p className="text-[#1A1A1A]/70 text-xs tracking-widest uppercase" style={{ letterSpacing: '0.1em' }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
