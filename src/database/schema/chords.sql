CREATE TABLE IF NOT EXISTS chords (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chord TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now', 'localtime'))
);