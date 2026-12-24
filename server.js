/* TNPSC AE Hub: static frontend + tiny API for syncing your progress between devices.
 * Env: PORT (Render sets it), SYNC_PIN (required to enable sync), DATABASE_URL (optional Postgres; otherwise a JSON file). */
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const SYNC_PIN = process.env.SYNC_PIN || '';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '.data');
const FILE = path.join(DATA_DIR, 'state.json');

/* ---------- storage: Postgres if DATABASE_URL, else a JSON file ---------- */
let pool = null;
if (process.env.DATABASE_URL) {
  const { Pool } = require('pg');
  pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.PGSSL === 'off' ? false : { rejectUnauthorized: false }, max: 3 });
}
async function initStore() {
  if (pool) await pool.query('CREATE TABLE IF NOT EXISTS progress (id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at BIGINT NOT NULL)');
  else fs.mkdirSync(DATA_DIR, { recursive: true });
}
async function readState() {
  if (pool) {
    const r = await pool.query('SELECT body, updated_at FROM progress WHERE id=$1', ['main']);
    return r.rows[0] ? { body: r.rows[0].body, updatedAt: Number(r.rows[0].updated_at) } : null;
  }
  try { const j = JSON.parse(fs.readFileSync(FILE, 'utf8')); return { body: j.body, updatedAt: j.updatedAt }; } catch (e) { return null; }
}
async function writeState(body) {
  const updatedAt = Date.now();
  if (pool) await pool.query('INSERT INTO progress(id,body,updated_at) VALUES($1,$2,$3) ON CONFLICT (id) DO UPDATE SET body=EXCLUDED.body, updated_at=EXCLUDED.updated_at', ['main', body, updatedAt]);
  else { const tmp = FILE + '.tmp'; fs.writeFileSync(tmp, JSON.stringify({ body, updatedAt })); fs.renameSync(tmp, FILE); }
  return updatedAt;
}

/* ---------- app ---------- */
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '3mb' }));

function pinOk(req) {
  if (!SYNC_PIN) return false;
  const got = Buffer.from(String(req.get('x-sync-pin') || ''));
  const want = Buffer.from(SYNC_PIN);
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}

app.get('/api/health', (req, res) => res.json({ ok: true, sync: !!SYNC_PIN, store: pool ? 'postgres' : 'file' }));

app.get('/api/state', async (req, res) => {
  if (!pinOk(req)) return res.status(401).json({ error: 'Wrong or missing PIN' });
  try { const s = await readState(); res.json(s ? { state: s.body, updatedAt: s.updatedAt } : { state: null, updatedAt: 0 }); }
  catch (e) { console.error(e); res.status(500).json({ error: 'Storage error' }); }
});

app.put('/api/state', async (req, res) => {
  if (!pinOk(req)) return res.status(401).json({ error: 'Wrong or missing PIN' });
  const body = req.body && req.body.state;
  if (typeof body !== 'string' || body.length > 2.5e6) return res.status(400).json({ error: 'Bad payload' });
  try { const p = JSON.parse(body); if (!p || typeof p !== 'object' || !p.settings) throw new Error('not a backup'); } catch (e) { return res.status(400).json({ error: 'Not a valid progress backup' }); }
  try { const updatedAt = await writeState(body); res.json({ ok: true, updatedAt }); }
  catch (e) { console.error(e); res.status(500).json({ error: 'Storage error' }); }
});

/* static frontend: only the site folders, never server files */
const opts = { maxAge: '1h', etag: true };
['css', 'data', 'js'].forEach(d => app.use('/' + d, express.static(path.join(__dirname, d), opts)));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
['index', 'hub', 'tests', 'exam', 'notes'].forEach(n => app.get('/' + n + '.html', (req, res) => res.sendFile(path.join(__dirname, n + '.html'))));
app.use((req, res) => res.status(404).type('text').send('Not found'));

initStore().then(() => app.listen(PORT, () => console.log('TNPSC AE Hub listening on ' + PORT + (SYNC_PIN ? ' (sync on)' : ' (sync OFF: set SYNC_PIN)')))).catch(e => { console.error('Store init failed', e); process.exit(1); });
