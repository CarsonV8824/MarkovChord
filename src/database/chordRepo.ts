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
        LIMIT 7
    `);

    const results = stmt.all();

    return results.map(row => ({
        date: String(row.date),
        dateCount: Number(row.dateCount)
    }));
}

interface ReturnTopTenChords {
    chord: string;
    count: number;
}

export function getTopTenMostGeneratedChords(): ReturnTopTenChords[] {
    const stmt = db.prepare(`
        SELECT chord, COUNT(*) as chord_count
        FROM chords
        GROUP BY chord
		ORDER BY chord_count DESC
		LIMIT 10
        `)
    const results = stmt.all();

    return results.map(row => ({
        chord: String(row.chord),
        count:Number(row.chord_count)
    }))
}