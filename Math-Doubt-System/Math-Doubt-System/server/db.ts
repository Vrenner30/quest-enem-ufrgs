import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "../shared/schema";

// Isso cria o banco de dados em um arquivo local no seu PC
const sqlite = new Database("sqlite.db");
export const db = drizzle(sqlite, { schema });