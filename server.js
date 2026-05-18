const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── DATA HELPERS ───────────────────────────────────────

function dataPath(file) {
  return path.join(DATA_DIR, file + '.json');
}

function read(file, def = {}) {
  try {
    if (!fs.existsSync(dataPath(file))) return def;
    return JSON.parse(fs.readFileSync(dataPath(file), 'utf8'));
  } catch { return def; }
}

function write(file, data) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(dataPath(file), JSON.stringify(data, null, 2));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

// ─── WEIGHT ROUTES ──────────────────────────────────────

app.get('/api/weight', (req, res) => {
  res.json(read('weight', []));
});

app.post('/api/weight', (req, res) => {
  const { weight, date } = req.body;
  if (!weight) return res.status(400).json({ error: 'Weight required' });
  const history = read('weight', []);
  const entry = { weight: parseFloat(weight), date: date || todayKey(), id: Date.now() };
  history.push(entry);
  write('weight', history);
  res.json(entry);
});

app.delete('/api/weight/:id', (req, res) => {
  const history = read('weight', []);
  const filtered = history.filter(e => e.id !== parseInt(req.params.id));
  write('weight', filtered);
  res.json({ ok: true });
});

// ─── WORKOUT ROUTES ─────────────────────────────────────

app.get('/api/workouts', (req, res) => {
  res.json(read('workouts', []));
});

app.post('/api/workouts', (req, res) => {
  const { day, exercises, notes, date } = req.body;
  if (!day) return res.status(400).json({ error: 'Day required' });
  const workouts = read('workouts', []);
  const entry = { id: Date.now(), day, exercises: exercises || {}, notes: notes || '', date: date || todayKey() };
  workouts.push(entry);
  write('workouts', workouts);

  // Update PRs
  const prs = read('prs', {});
  Object.entries(exercises || {}).forEach(([exId, sets]) => {
    let maxWeight = 0, maxReps = 0;
    Object.values(sets).forEach(s => {
      if (s.weight && s.done && parseFloat(s.weight) > maxWeight) {
        maxWeight = parseFloat(s.weight);
        maxReps = parseInt(s.reps) || 0;
      }
    });
    if (maxWeight > 0) {
      if (!prs[exId] || maxWeight > prs[exId].weight) {
        prs[exId] = { weight: maxWeight, reps: maxReps, date: date || todayKey(), previous: prs[exId] || null };
      }
    }
  });
  write('prs', prs);

  // Update session log
  const sessions = read('sessions', []);
  const today = date || todayKey();
  if (!sessions.includes(today)) sessions.push(today);
  write('sessions', sessions);

  // Update last day
  write('lastday', { day });

  res.json(entry);
});

app.get('/api/workouts/last/:day', (req, res) => {
  const workouts = read('workouts', []);
  const filtered = workouts.filter(w => w.day === req.params.day).reverse();
  res.json(filtered[0] || null);
});

// ─── PR ROUTES ──────────────────────────────────────────

app.get('/api/prs', (req, res) => {
  res.json(read('prs', {}));
});

// ─── SESSIONS ROUTES ────────────────────────────────────

app.get('/api/sessions', (req, res) => {
  res.json(read('sessions', []));
});

app.get('/api/lastday', (req, res) => {
  res.json(read('lastday', { day: null }));
});

// ─── NUTRITION ROUTES ───────────────────────────────────

app.get('/api/nutrition/:date', (req, res) => {
  const all = read('nutrition', {});
  res.json(all[req.params.date] || { selected: [], custom: [] });
});

app.post('/api/nutrition/:date', (req, res) => {
  const all = read('nutrition', {});
  all[req.params.date] = req.body;
  write('nutrition', all);
  res.json(all[req.params.date]);
});

// ─── CATCH ALL ──────────────────────────────────────────

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`GAINS running on port ${PORT}`);
});
