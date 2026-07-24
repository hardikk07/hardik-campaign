import { motion } from 'framer-motion'

const qualities = [
  {
    mark: 'I',
    title: 'Student First',
    body: 'Every decision will prioritize student growth and experience.'
  },
  {
    mark: 'II',
    title: 'Action Over Promises',
    body: 'Focused on delivering measurable outcomes, not just campaign slogans.'
  },
  {
    mark: 'III',
    title: 'Collaborative Leader',
    body: 'I believe the best ideas come from listening and working together.'
  },
  {
    mark: 'IV',
    title: 'Future Focused',
    body: 'Building systems and partnerships that continue benefiting SOIL beyond one academic year.'
  }
]

export default function QualitiesSection() {
  return (
    <section className="relative w-full bg-surface px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <motion.p
          className="eyebrow mb-3 text-[10px] text-gold"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
        >
          The Manifesto
        </motion.p>
        <motion.h2
          className="mb-14 font-display text-3xl font-semibold sm:text-4xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          What I stand for
        </motion.h2>

        <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
          {qualities.map((q, i) => (
            <motion.div
              key={q.mark}
              className="group flex items-start gap-6 py-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <span className="eyebrow pt-1 text-xs text-muted transition-colors group-hover:text-gold">
                {q.mark}
              </span>
              <div>
                <h3 className="font-display text-xl font-medium text-ivory sm:text-2xl">
                  {q.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {q.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
