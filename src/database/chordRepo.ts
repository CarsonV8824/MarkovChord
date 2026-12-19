import db from "./connection.js";

export function saveChord(chord: string): void {
    const stmt = db.prepare(
        "INSERT INTO chords (chord) VALUES (?)"
    );

    stmt.run(chord);
}

interface ReturnDateData {
    date: string;
    dateCount: number;
}

export function getAllChordData(): ReturnDateData[] {
    const stmt = db.prepare(`
        SELECT
            DATE(created_at) AS date,
            COUNT(*) AS dateCount
        FROM chords
        GROUP BY DATE(created_at)
        ORDER BY date ASC
    `);

    const results = stmt.all();

    return results.map(row => ({
        date: String(row.date),
        dateCount: Number(row.dateCount)
    }));
}