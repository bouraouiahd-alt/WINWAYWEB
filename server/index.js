// =============================================
//  WINWAY — Express Server (server/index.js)
// =============================================

const express = require("express");
const path    = require("path");
const cors    = require("cors");

const app  = express();
const PORT = process.env.PORT || 3000;

// ---- Middleware ----
app.use(cors());
app.use(express.json());

// ---- Static files (HTML, CSS, JS) ----
// Serve everything inside /public
app.use(express.static(path.join(__dirname, "../public")));

// ---- Routes ----
const apiRoutes = require("./routes/api");
app.use("/api", apiRoutes);

// ---- Root → splash screen ----
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/pages/splash.html"));
});

// ---- 404 handler ----
app.use((req, res) => {
  res.status(404).json({ error: "Route non trouvée" });
});

// ---- Start server ----
app.listen(PORT, () => {
  console.log(`\n✅  WinWay server running on http://localhost:${PORT}`);
  console.log(`📄  Splash page: http://localhost:${PORT}/pages/splash.html\n`);
});
