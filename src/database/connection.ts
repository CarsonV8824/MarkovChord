import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "databases", "chords.db");
const db: DatabaseSync = new DatabaseSync(dbPath);

db.exec(
    fs.readFileSync(
        path.join(__dirname, "schema", "chords.sql"),
        "utf-8"
    )
);

export default db;