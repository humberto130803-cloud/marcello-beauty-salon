import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import {
  GiScissors,
  GiWaterDrop,
  GiSparkles,
  GiWaveCrest,
  GiStaryu,
  GiHeartPlus,
} from 'react-icons/gi'
import { BsStars } from 'react-icons/bs'
import { MdFamilyRestroom } from 'react-icons/md'

const iconMap = {
  scissors: GiScissors,
  drop: GiWaterDrop,
  sparkles: BsStars,
  wave: GiWaveCrest,
  star: GiStaryu,
  family: MdFamilyRestroom,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 md:py-32 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${siteConfig.images.services})` }}
      />
      <div className="absolute inset-0 bg-[#1A1A1A]/92" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#C9A96E] text-xs tracking-[0.35em] uppercase mb-4"
          >
            Lo Que Ofrecemos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading text-[#F8F5F0] mb-4"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            Nuestros Servicios
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-16 h-px bg-[#C9A96E] mx-auto mb-6 origin-center"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[#E8E4DF]/60 max-w-md mx-auto text-sm"
            style={{ lineHeight: 1.8 }}
          >
            Todo lo que necesitas para lucir y sentirte increíble, en un solo lugar.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C9A96E]/10">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || GiScissors
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#1A1A1A]/80 hover:bg-[#2D2D2D]/90 p-8 md:p-10 transition-all duration-400 border border-[#C9A96E]/0 hover:border-[#C9A96E]/20"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center mb-6">
                  <Icon className="text-[#C9A96E] text-3xl group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Gold line that expands on hover */}
                <div className="w-8 h-px bg-[#C9A96E]/40 group-hover:w-16 group-hover:bg-[#C9A96E] transition-all duration-400 mb-5" />

                <h3
                  className="font-heading text-[#F8F5F0] text-xl mb-3"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  {service.title}
                </h3>
                <p className="text-[#E8E4DF]/60 text-sm leading-relaxed" style={{ lineHeight: 1.8 }}>
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
