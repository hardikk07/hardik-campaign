import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_FILE = path.join(__dirname, 'data', 'feedback.json')
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'change-me'
const PORT = process.env.PORT || 4000

// --- tiny JSON-file "database" -------------------------------------------
// No native modules to compile, so this installs instantly on any machine.
// It's plenty for a student council feedback form. If you outgrow it later,
// swap readAll/writeAll for a real database (Postgres, SQLite, etc).

function readAll() {
  if (!fs.existsSync(DB_FILE)) return []
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'))
  } catch {
    return []
  }
}

function writeAll(entries) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true })
  fs.writeFileSync(DB_FILE, JSON.stringify(entries, null, 2))
}

// --- app -------------------------------------------------------------------

const app = express()
app.use(cors())
app.use(express.json())
app.use('/admin', express.static(path.join(__dirname, 'public')))

app.post('/api/feedback', (req, res) => {
  const { name, batch, message } = req.body || {}

  if (!message || !message.trim()) {
    return res.status(400).json({ message: 'Feedback message is required.' })
  }

  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    name: (name || '').trim().slice(0, 120),
    batch: (batch || '').trim().slice(0, 120),
    message: message.trim().slice(0, 4000),
    submittedAt: new Date().toISOString()
  }

  const all = readAll()
  all.push(entry)
  writeAll(all)

  res.status(201).json({ ok: true })
})

// Protected read: requires ?token=ADMIN_TOKEN (set in server/.env)
app.get('/api/feedback', (req, res) => {
  if (req.query.token !== ADMIN_TOKEN) {
    return res.status(401).json({ message: 'Invalid or missing admin token.' })
  }
  const all = readAll().sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
  res.json(all)
})

app.listen(PORT, () => {
  console.log(`Feedback server running at http://localhost:${PORT}`)
  console.log(`Admin viewer:            http://localhost:${PORT}/admin`)
})
