require('dotenv').config();
const { Client } = require('pg');
const c = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 15000 });
(async () => {
  await c.connect();
  const u = await c.query('SELECT id, name, email, role, "challengeStartDate" FROM users ORDER BY id');
  console.log('USERS:'); u.rows.forEach(r => console.log(`  ${r.id} ${r.email} role=${r.role} start=${r.challengeStartDate}`));
  const w = await c.query('SELECT count(*) FROM weeks');
  console.log('weeks:', w.rows[0].count);
  const p = await c.query('SELECT "userId", count(*) FILTER (WHERE completed) AS done, count(*) AS total FROM "Progress" GROUP BY "userId"');
  console.log('progress:', JSON.stringify(p.rows));
  await c.end(); process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
