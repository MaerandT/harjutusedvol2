const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.urlencoded({ extended: true }));

// Andmebaasi aadress tuleb keskkonnamuutujast, mitte koodist
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({
  connectionString,
  // Väline Renderi aadress nõuab SSL-i, sisemine ja kohalik mitte
  ssl: connectionString && connectionString.includes('render.com')
    ? { rejectUnauthorized: false }
    : false,
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS inimesed (
      id SERIAL PRIMARY KEY,
      nimi TEXT NOT NULL,
      lisatud TIMESTAMPTZ DEFAULT now()
    )`);
}

app.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM inimesed ORDER BY id DESC');
  const list = rows.map(r => `<li>${escapeHtml(r.nimi)}</li>`).join('');
  res.send(`
    <h1>Register</h1>
    <form method="POST" action="/lisa">
      <input name="nimi" placeholder="Nimi" required>
      <button>Lisa</button>
    </form>
    <ul>${list}</ul>`);
});

app.post('/lisa', async (req, res) => {
  await pool.query('INSERT INTO inimesed (nimi) VALUES ($1)', [req.body.nimi]);
  res.redirect('/');
});

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Render annab pordi muutujas PORT
const PORT = process.env.PORT || 3000;
initDb()
  .then(() => app.listen(PORT, () => console.log(`Käivitus pordil ${PORT}`)))
  .catch(err => { console.error('Andmebaasi viga:', err); process.exit(1); });
