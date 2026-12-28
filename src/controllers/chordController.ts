import type { Request, Response } from 'express';
import { generateNextChord, validChord, getAllChords, generateNextCustomChord, getChordPropablitiesOnCertainChords } from '../services/chordService.js';
import { saveChord, getAllChordData } from "../database/chordRepo.js"


export function generateChord(req: Request, res: Response) {
    const body = req.body as { chord?: unknown } | undefined;
    const chord = body?.chord;

    if (!Array.isArray(chord) || chord.length === 0 || !chord.every((item: unknown) => typeof item === 'string')) {
        return res.status(400).json({
            error: 'Chord must be a non-empty array of strings'
        });
    }

    const newChord = chord.join(' ');
    if (!validChord(newChord)) {
        return res.status(400).json({ error: "chord are not in the right format! refer to the valid chord list" })
    }

    const result = generateNextChord(newChord);

    res.json({
        input: chord,
        generated: result
    });
    saveChord(result);
    console.log(getAllChordData())
}

export function getEveryChord(req: Request, res: Response) {
    res.json({
        allChords: getAllChords()
    });
}

export function generateCustomChords(req: Request, res: Response) {
    const body = req.body as { chord?: unknown, chordList?: unknown } | undefined;
    const chord = body?.chord;
    const chordList = body?.chordList;

    if (!Array.isArray(chord) || chord.length === 0 || !chord.every((item: unknown) => typeof item === 'string')) {
        return res.status(400).json({
            error: 'Chord must be a non-empty array of strings'
        });
    }

    if (typeof chordList !== "string" || chordList.trim().length === 0) {
        return res.status(400).json({
            error: 'Chord list must be a non-empty string'
        });
    }

    const newChord = chord.join(' ');
    let result: string;
    try {
        result = generateNextCustomChord(newChord, chordList);
        res.json({
            input: chord,
            generated: result
        });
    } catch (error) {
        return res.status(400).json({ error: "Check your format of your chords" })
    }

}

export function getChordProp(req: Request, res: Response) {
    const body = req.body as { chords?: unknown; chord?: unknown } | undefined;
    const chords = body?.chords ?? body?.chord;

    if (!Array.isArray(chords) || chords.length < 2 || !chords.every((item: unknown) => typeof item === 'string')) {
        return res.status(400).json({
            error: 'Chords must be an array containing at least two strings'
        });
    }

    const progression = chords.join(' ');
    if (!validChord(progression)) {
        return res.status(400).json({
            error: 'Chords are not in the supported chord format'
        });
    }

    try {
        const result = getChordPropablitiesOnCertainChords(progression);
        return res.json({
            input: chords,
            probabilities: result
        });
    } catch (error) {
        return res.status(400).json({
            error: 'Check the format of your chords'
        });
    }
}