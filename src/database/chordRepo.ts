import db from "./connection.js";
import { SQLOutputValue } from "node:sqlite";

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

    const results: Record<string, SQLOutputValue>[] = stmt.all();

    let returnArray: ReturnDateData[] = [];
    for (let res of results) {
        returnArray.push({ date: String(res.date), dateCount: Number(res.dateCount) });
    }
    return returnArray;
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
    const results: Record<string, SQLOutputValue>[] = stmt.all();

    let returnArray: ReturnTopTenChords[] = [];
    for (let row of results) {
        returnArray.push({ chord: String(row.chord), count: Number(row.chord_count) });
    }
    return returnArray;

}