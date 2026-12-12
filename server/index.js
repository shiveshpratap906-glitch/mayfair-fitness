import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 5000;
const PLANS = ['Monthly Plan', 'Quarterly Plan', 'Yearly Plan'];

const db = new Database(path.join(__dirname, 'enquiries.db'));
db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL, phone TEXT NOT NULL, plan TEXT NOT NULL,
  joining_date TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)`);
const insert = db.prepare('INSERT INTO enquiries (name, phone, plan, joining_date) VALUES (?, ?, ?, ?)');

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: '10kb' }));

function validate({ name, phone, plan, joiningDate } = {}) {
  const errors = {};
  const n = String(name || '').trim();
  const p = String(phone || '').replace(/[\s-]/g, '');
  if (n.length < 2 || n.length > 60) errors.name = 'Enter your name (2-60 characters).';
  if (!/^(\+91)?[6-9]\d{9}$/.test(p)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!PLANS.includes(plan)) errors.plan = 'Choose a membership plan.';
  const d = new Date(joiningDate);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(joiningDate || '') || isNaN(d) || d < today) errors.joiningDate = 'Choose today or a future date.';
  return { errors, clean: { name: n, phone: p, plan, joiningDate } };
}

app.post('/api/enquiries', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }), (req, res) => {
  const { errors, clean } = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ errors });
  const r = insert.run(clean.name, clean.phone, clean.plan, clean.joiningDate);
  res.status(201).json({ id: r.lastInsertRowid });
});

app.get('/api/enquiries', (req, res) => {
  const key = process.env.ADMIN_KEY;
  if (!key || req.get('x-admin-key') !== key) return res.status(401).json({ error: 'Unauthorized' });
  res.json(db.prepare('SELECT * FROM enquiries ORDER BY id DESC LIMIT 500').all());
});

const dist = path.join(__dirname, '../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_, res) => res.sendFile(path.join(dist, 'index.html')));
}
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
