import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

// Fix __dirname (for ES Modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve all static assets (CSS, JS, images)
app.use(express.static(__dirname));

// ---------- PAGE ROUTES ----------
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/gallery", (req, res) => {
  res.sendFile(path.join(__dirname, "gallery.html"));
});

app.get("/more", (req, res) => {
  res.sendFile(path.join(__dirname, "more.html"));
});

// ---------- 404 HANDLER ----------
app.use((req, res) => {
  res.status(404).send("404 - Page Not Found");
});

// ---------- START SERVER ----------
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
