import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'

const here = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = Number(process.env.PORT) || 4100

app.use(cors())

// Liveness probe.
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

// Serves the single listing document. In a real marketplace this would be a DB
// lookup by id; here it's one static JSON file to keep the backend thin.
app.get('/api/listing', async (_req, res) => {
  try {
    const raw = await readFile(path.join(here, '..', 'data', 'listing.json'), 'utf-8')
    res.type('application/json').send(raw)
  } catch {
    res.status(500).json({ error: 'Could not read listing data' })
  }
})

app.listen(PORT, () => {
  console.log(`StayNest API listening on http://localhost:${PORT}`)
})

export default app

