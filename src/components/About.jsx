import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="bg-[#F8F5F0] py-24 md:py-32 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
            <img
              src={siteConfig.images.about}
              alt="Estilista en Marcello Beauty Salon"
              className="w-full h-full object-cover"
            />
            {/* Gold accent frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C9A96E] pointer-events-none" />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute -top-6 -right-6 bg-[#1A1A1A] text-[#C9A96E] px-6 py-4 text-center shadow-xl"
          >
            <p className="text-3xl font-heading" style={{ fontFamily: 'Marcellus, serif' }}>4.9</p>
            <p className="text-xs tracking-widest text-[#E8E4DF]/70 uppercase mt-1">Estrellas</p>
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[#1A1A1A]"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#C9A96E] text-xs tracking-[0.3em] uppercase mb-4"
          >
            Nuestra Historia
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading text-[#1A1A1A] leading-tight mb-4"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            Donde la belleza
            <br />
            <em className="text-[#C9A96E] not-italic">se hace arte</em>
          </motion.h2>

          {/* Gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-px bg-[#C9A96E] mb-8 origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#2D2D2D]/80 leading-relaxed mb-6"
            style={{ lineHeight: 1.9 }}
          >
            Marcello Beauty Salon nació del deseo de crear un espacio donde cada cliente se sienta
            especial. Más que un salón, somos un lugar de confianza donde familias y personas de
            toda Panamá vienen a renovarse.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[#2D2D2D]/80 leading-relaxed mb-10"
            style={{ lineHeight: 1.9 }}
          >
            Con Marcello al frente, cada visita es una experiencia personalizada. Su trato amable
            y profesionalismo han construido una clientela fiel que regresa una y otra vez.
            La calificación de 4.9 estrellas en Google lo dice todo.
          </motion.p>

          {/* Values */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { title: 'Confianza', desc: 'Clientes que siempre regresan' },
              { title: 'Calidad', desc: 'Resultados que hablan solos' },
              { title: 'Calidez', desc: 'Trato amable y familiar' },
              { title: 'Profesionalismo', desc: 'Técnicas y productos de primer nivel' },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              >
                <p className="font-heading text-[#1A1A1A] mb-1" style={{ fontFamily: 'Marcellus, serif' }}>{v.title}</p>
                <p className="text-[#2D2D2D]/60 text-sm" style={{ lineHeight: 1.6 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
