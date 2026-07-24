import { useState } from 'react'
import { motion } from 'framer-motion'
import { submitFeedback } from '../lib/api.js'

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: '', batch: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!form.message.trim()) {
      setError('Let me know what changes or expectations you have — that field is the whole point.')
      setStatus('error')
      return
    }
    setStatus('sending')
    setError('')
    try {
      await submitFeedback(form)
      setStatus('sent')
      setForm({ name: '', batch: '', message: '' })
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <section className="relative w-full bg-ink px-6 py-28">
      <div className="mx-auto max-w-xl">
        <motion.p
          className="eyebrow mb-3 text-[10px] text-gold"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
        >
          Your Voice
        </motion.p>
        <motion.h2
          className="mb-3 font-display text-3xl font-semibold sm:text-4xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          What would you change?
        </motion.h2>
        <motion.p
          className="mb-10 text-sm text-muted sm:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          Tell me what you expect from the next Student Council President. Every response
          reaches me directly — no comment is too small.
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs text-muted">
              Name (optional)
              <input
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
                className="rounded-lg border border-white/10 bg-surface2 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs text-muted">
              Batch / Section (optional)
              <input
                type="text"
                value={form.batch}
                onChange={update('batch')}
                placeholder="e.g. PGDM 2025–27, Sec B"
                className="rounded-lg border border-white/10 bg-surface2 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-xs text-muted">
            What changes or expectations do you have? *
            <textarea
              value={form.message}
              onChange={update('message')}
              rows={5}
              placeholder="Tell me honestly — what should the next council actually fix?"
              className="resize-none rounded-lg border border-white/10 bg-surface2 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold"
            />
          </label>

          {status === 'error' && (
            <p className="text-xs text-red-400">{error}</p>
          )}
          {status === 'sent' && (
            <p className="text-xs text-leaf-light">
              Thank you — your feedback has been recorded.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-2 rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-ink transition-transform active:scale-[0.98] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Submit feedback'}
          </button>

          <p className="text-[11px] text-muted">
            Backend not running yet? Start it from the <code>server/</code> folder — see the
            README for the two-minute setup.
          </p>
        </motion.form>
      </div>
    </section>
  )
}
