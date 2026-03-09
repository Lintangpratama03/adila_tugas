import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("results.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    class TEXT NOT NULL,
    level INTEGER NOT NULL,
    score INTEGER NOT NULL,
    reflection TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/results", (req, res) => {
    const { name, class: className, level, score, reflection } = req.body;
    if (!name || !className || level === undefined || score === undefined) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const stmt = db.prepare(
        "INSERT INTO results (name, class, level, score, reflection) VALUES (?, ?, ?, ?, ?)"
      );
      stmt.run(name, className, level, score, reflection || "");
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Database error" });
    }
  });

  app.get("/api/results", (req, res) => {
    const password = req.query.password;
    if (password !== "162003") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const results = db.prepare("SELECT * FROM results ORDER BY timestamp DESC").all();
      res.json(results);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Database error" });
    }
  });

  app.delete("/api/results", (req, res) => {
    const password = req.query.password;
    if (password !== "162003") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      db.prepare("DELETE FROM results").run();
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Database error" });
    }
  });

  app.delete("/api/results/:id", (req, res) => {
    const password = req.query.password;
    if (password !== "162003") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { id } = req.params;
    try {
      db.prepare("DELETE FROM results WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Database error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
