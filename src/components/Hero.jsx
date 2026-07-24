import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import Embers from './Embers.jsx'

export default function Hero() {
  return (
    <section className="relative h-[100svh] w-full flex flex-col items-center justify-between overflow-hidden bg-ink">
      {/* ambient 3D particle field — the only thing occupying the empty space */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6], fov: 50 }}
            gl={{ antialias: false, alpha: true }}
          >
            <Embers />
          </Canvas>
        </Suspense>
      </div>

      <div className="relative z-10 flex-1" />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-3 pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
      >
        <p className="eyebrow text-[10px] text-muted">SOIL · School of Business Design</p>
        <p className="eyebrow text-[10px] text-gold">Student Council Elections · 2026</p>
      </motion.div>

      <motion.div
        className="relative z-10 mb-8 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.6, repeat: Infinity, repeatType: 'reverse' }}
      >
        <span className="eyebrow text-[9px] text-muted">scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-muted to-transparent" />
      </motion.div>
    </section>
  )
}
