import type { Request, Response } from 'express';
import { generateNextChord, validChord, getAllChords } from '../services/chordService.js';
import {saveChord, getAllChordData} from "../database/chordRepo.js"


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
    saveChord(newChord+ " " + result);
    console.log(getAllChordData())
}   

export function getEveryChord(req: Request, res: Response) {
    res.json({
        allChords:getAllChords()
    });
}