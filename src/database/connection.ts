import { DatabaseSync } from "node:sqlite";

export const db:DatabaseSync = new DatabaseSync("chords.db");
