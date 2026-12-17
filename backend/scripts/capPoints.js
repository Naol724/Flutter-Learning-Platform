require('dotenv').config();
const { Client } = require('pg');
const c = new Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 15000 });
(async () => {
  await c.connect();
  const r = await c.query(`
    UPDATE "Progress" p
    SET points = w."maxPoints"
    FROM weeks w
    WHERE p."weekId" = w.id AND p.points > COALESCE(w."maxPoints", 100)
    RETURNING p.id, p.points
  `);
  console.log('capped rows:', r.rowCount, JSON.stringify(r.rows));
  // refresh user totals
  const u = await c.query(`
    UPDATE users u SET "totalPoints" = COALESCE((
      SELECT SUM(p.points) FROM "Progress" p WHERE p."userId" = u.id
    ), 0)
    RETURNING u.id, u."totalPoints"
  `);
  console.log('user totals:', JSON.stringify(u.rows));
  await c.end(); process.exit(0);
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
