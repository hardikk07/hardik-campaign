import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Seal3D from './Seal3D.jsx'

export default function PhotoReveal() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 0.55, 1], [140, 0, -60])
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [0.86, 1, 1.04])
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.55, 0.95], [0, 1, 1, 0.85])
  const sealOpacity = useTransform(scrollYProgress, [0.3, 0.55], [0, 1])
  const sealScale = useTransform(scrollYProgress, [0.3, 0.6], [0.6, 1])

  return (
    <section ref={ref} className="relative min-h-[140vh] w-full bg-ink px-6">
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center">
        <motion.div style={{ opacity: sealOpacity, scale: sealScale }} className="absolute top-[8%] h-40 w-40 sm:h-56 sm:w-56">
          <Seal3D className="h-full w-full" />
        </motion.div>

        <motion.div style={{ y, scale, opacity }} className="relative flex flex-col items-center">
          {/* podium base rendered in CSS so it composites cleanly with any cutout PNG */}
          <div className="relative">
            <img
              src="/assets/hardik-cutout.png"
              alt="Hardik Behal at the SOIL podium"
              className="photo-cutout relative z-10 h-[52vh] max-h-[520px] w-auto select-none"
              draggable={false}
            />
            <div className="podium-glow pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gold/10 to-transparent" />
          </div>

          <motion.p
            className="eyebrow z-10 mt-6 text-center text-[10px] text-gold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9 }}
          >
            Hardik Behal · PGDM · SOIL Manesar
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
