require('dotenv').config();
const { Client } = require('pg');
const c = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 15000 });
(async () => {
  await c.connect();
  for (const t of ['Submissions', 'Submission']) {
    const r = await c.query('SELECT column_name FROM information_schema.columns WHERE table_name = $1 ORDER BY ordinal_position', [t]);
    console.log(t + ': ' + r.rows.map(x => x.column_name).join(', '));
  }
  const r2 = await c.query('SELECT id, "userId", "weekId", status, "submittedAt" FROM "Submissions" ORDER BY id DESC LIMIT 8');
  console.log(JSON.stringify(r2.rows));
  await c.end();
  process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
