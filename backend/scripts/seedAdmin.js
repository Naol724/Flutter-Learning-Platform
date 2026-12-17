// Idempotent admin seed — safe to run on every deploy.
// Credentials come from env vars so production can override them:
//   ADMIN_EMAIL    (default: admin@example.com)
//   ADMIN_PASSWORD (default: admin123)
// The User model hook bcrypt-hashes the password automatically.
const { sequelize, User } = require('../models');
require('dotenv').config();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

const run = async () => {
  console.log(`Seeding admin: ${ADMIN_EMAIL}`);

  let admin = await User.findOne({ where: { email: ADMIN_EMAIL } });

  if (!admin) {
    admin = await User.create({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      name: 'Course Administrator',
      role: 'admin',
      isActive: true,
      isEmailVerified: true,
      isVerified: true,
      authProvider: 'local'
    });
    console.log('Admin user created.');
  } else {
    const updates = {};
    if (admin.role !== 'admin') updates.role = 'admin';
    if (!admin.isActive) updates.isActive = true;
    // Only reset the password when ADMIN_PASSWORD was explicitly provided
    if (process.env.ADMIN_PASSWORD) updates.password = ADMIN_PASSWORD;
    if (Object.keys(updates).length) {
      await admin.update(updates);
      console.log('Admin user updated:', Object.keys(updates).join(', '));
    } else {
      console.log('Admin user already exists — no changes.');
    }
  }

  console.log('Done. Admin login:', ADMIN_EMAIL);
};

run()
  .then(() => sequelize.close())
  .catch(async (err) => {
    console.error('Admin seed failed:', err);
    await sequelize.close();
    process.exit(1);
  });
