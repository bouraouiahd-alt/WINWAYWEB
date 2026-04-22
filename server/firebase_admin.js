// =============================================
//  WINWAY — Firebase Admin SDK (server/firebase_admin.js)
//
//  OPTIONAL — only needed if you want the server
//  to write directly to Firestore (e.g. from ESP32)
// =============================================

// HOW TO USE:
// 1. Go to Firebase Console → Project Settings → Service Accounts
// 2. Click "Generate new private key" → download the JSON file
// 3. Save it as  server/serviceAccountKey.json
// 4. Uncomment the code below

/*
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = admin;
*/

// For now, export null so other files can import without crashing
module.exports = null;
