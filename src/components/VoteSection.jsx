import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function VoteSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [35, 0, -20])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40])

  return (
    <section
      ref={ref}
      className="relative flex min-h-[90vh] w-full flex-col items-center justify-center gap-6 bg-ink px-6 py-24"
      style={{ perspective: 1000 }}
    >
      <motion.p
        className="eyebrow text-[10px] text-leaf-light"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8 }}
      >
        Ballot No. — SOIL President 2026
      </motion.p>

      <motion.h1
        style={{ rotateX, opacity, y, transformStyle: 'preserve-3d' }}
        className="extrude-gold text-center font-display text-[13vw] font-semibold leading-[0.95] sm:text-[9vw] md:text-[7vw]"
      >
        VOTE FOR
        <br />
        HARDIK BEHAL
      </motion.h1>

      <motion.p
        className="max-w-md text-center text-sm text-muted"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Leadership built on listening — for every PGDM student at SOIL.
      </motion.p>
    </section>
  )
}
