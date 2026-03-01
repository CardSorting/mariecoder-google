import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import { Kysely, SqliteDialect } from "kysely";
import path from "path";

// --- Database Setup ---
interface ProjectTable {
  id: number;
  name: string;
  prompt: string;
  html: string;
  css: string;
  js: string;
  created_at: string;
}

interface DatabaseSchema {
  projects: ProjectTable;
}

const dbFile = path.join(process.cwd(), "builder.db");
const nativeDb = new Database(dbFile);

// Initialize table
nativeDb.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    prompt TEXT NOT NULL,
    html TEXT NOT NULL,
    css TEXT NOT NULL,
    js TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const db = new Kysely<DatabaseSchema>({
  dialect: new SqliteDialect({
    database: nativeDb,
  }),
});

// --- Server Setup ---
async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await db
        .selectFrom("projects")
        .selectAll()
        .orderBy("created_at", "desc")
        .execute();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    const { name, prompt, html, css, js } = req.body;
    try {
      const result = await db
        .insertInto("projects")
        .values({ name, prompt, html, css, js })
        .executeTakeFirst();
      res.json({ id: Number(result.insertId) });
    } catch (error) {
      res.status(500).json({ error: "Failed to save project" });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    const { id } = req.params;
    try {
      await db.deleteFrom("projects").where("id", "=", Number(id)).execute();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  app.put("/api/projects/:id", async (req, res) => {
    const { id } = req.params;
    const { name, prompt, html, css, js } = req.body;
    try {
      await db
        .updateTable("projects")
        .set({ name, prompt, html, css, js })
        .where("id", "=", Number(id))
        .execute();
      
      const updated = await db
        .selectFrom("projects")
        .selectAll()
        .where("id", "=", Number(id))
        .executeTakeFirst();
        
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update project" });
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
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
