// Idempotent migration for Google Sign-In support.
// - Makes users.password nullable (Google accounts have no password)
// - Adds googleUid / photoURL / authProvider columns
// Safe to run multiple times; never drops or overwrites data.
const { sequelize } = require('../models');

const run = async () => {
  console.log('Running Google-auth migration...');

  await sequelize.query(`ALTER TABLE "users" ALTER COLUMN "password" DROP NOT NULL`);
  console.log('users.password is now nullable');

  await sequelize.query(`ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "googleUid" VARCHAR(255)`);
  await sequelize.query(`ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "photoURL" VARCHAR(500)`);
  await sequelize.query(`ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "authProvider" VARCHAR(255) DEFAULT 'local'`);
  console.log('googleUid / photoURL / authProvider columns ensured');

  console.log('Google-auth migration complete.');
};

run()
  .then(() => sequelize.close())
  .catch(async (err) => {
    console.error('Migration failed:', err);
    await sequelize.close();
    process.exit(1);
  });
