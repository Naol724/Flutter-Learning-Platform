const admin = require('firebase-admin');
const { getAuth } = require('firebase-admin/auth');

// Firebase is optional: the API must keep working (admin login etc.)
// when it is not configured. Credentials come from env vars — never
// hardcode a service account.
//
// Supported configurations:
//   FIREBASE_SERVICE_ACCOUNT='{"type":"service_account",...}'  (full JSON)
// or individual vars:
//   FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY
//     (private key may contain literal \n — they are converted to newlines)

let app = null;

const isFirebaseConfigured = () => {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) return true;
  return !!(
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  );
};

const getApp = () => {
  if (app) return app;
  if (!isFirebaseConfigured()) return null;

  // firebase-admin v12+ exposes credential factories at top level (admin.cert),
  // older versions nested them under admin.credential — support both.
  const cert = admin.cert || admin.credential?.cert;
  if (!cert) {
    throw new Error('firebase-admin credential API not found');
  }

  let credential;
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    credential = cert(sa);
  } else {
    credential = cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    });
  }

  app = admin.initializeApp({ credential });
  return app;
};

// Verify a Firebase ID token (from Google Sign-In on the client).
// Returns the decoded token payload, or throws on invalid/expired tokens.
const verifyIdToken = async (idToken) => {
  const firebaseApp = getApp();
  if (!firebaseApp) {
    const err = new Error('Firebase is not configured on the server');
    err.code = 'FIREBASE_NOT_CONFIGURED';
    throw err;
  }
  return getAuth(firebaseApp).verifyIdToken(idToken);
};

module.exports = { isFirebaseConfigured, verifyIdToken };
