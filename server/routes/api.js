// =============================================
//  WINWAY — API Routes (server/routes/api.js)
// =============================================

const express = require("express");
const router  = express.Router();

// ============================================================
//  NOTE : All Firebase operations (Auth, Firestore) are done
//  directly in the browser using the Firebase JS SDK.
//  This Node.js server acts as:
//    1. A static file server for HTML/CSS/JS pages
//    2. A place to add backend-only logic if needed
//       (e.g. sending emails, admin tasks, IoT data relay)
// ============================================================

// ---- GET /api/status ----
// Health check — useful to confirm the server is alive
router.get("/status", (req, res) => {
  res.json({
    status: "ok",
    app:    "WinWay",
    time:   new Date().toISOString(),
  });
});

// ---- POST /api/esp32/update ----
// Endpoint for ESP32 to POST counter + status data
// The ESP32 sends: { placeId, counter, status }
// This forwards it to Firestore via Admin SDK (optional)
// For now it just logs and returns 200 so ESP32 isn't blocked.
router.post("/esp32/update", (req, res) => {
  const { placeId, counter, status } = req.body;

  if (!placeId) {
    return res.status(400).json({ error: "placeId requis" });
  }

  console.log(`📡 ESP32 update — place: ${placeId} | counter: ${counter} | status: ${status}`);

  // TODO: If you want the server to write to Firestore directly,
  // install firebase-admin and uncomment the block below:
  //
  // const admin = require("../firebase_admin"); // see firebase_admin.js
  // await admin.firestore().collection("places").doc(placeId).update({
  //   counter,
  //   status,
  //   updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  // });

  res.json({ success: true, message: "Reçu avec succès" });
});

// ---- GET /api/places ----
// Optional: return places list from server side (uses admin SDK)
// For now returns a placeholder
router.get("/places", (req, res) => {
  res.json({
    message: "Utilisez Firestore directement depuis le navigateur pour les listes en temps réel.",
    hint:    "Voir public/js/firebase.js → onSnapshot(collection(db, 'places'), ...)",
  });
});

module.exports = router;
