import Database from "better-sqlite3";

const sqlite = new Database("sqlite.db");

sqlite.exec(`
  CREATE TABLE IF NOT EXISTS ufrgs_questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    year INTEGER NOT NULL,
    number INTEGER NOT NULL,
    context TEXT,
    statement TEXT NOT NULL,
    alternative_a TEXT NOT NULL,
    alternative_b TEXT NOT NULL,
    alternative_c TEXT NOT NULL,
    alternative_d TEXT NOT NULL,
    alternative_e TEXT NOT NULL,
    correct_alternative TEXT NOT NULL,
    image_url TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log("✅ Tabela ufrgs_questions criada com sucesso!");
sqlite.close();