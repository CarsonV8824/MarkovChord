import type { Request, Response } from 'express';
import { generateNextChord, validChord, getAllChords } from '../services/chordService.js';

export function generateChord(req: Request, res: Response) {
    const { chord } = req.body;

    if (!chord) {
        return res.status(400).json({
            error: 'Chord is required'
        });
    }
    if (!validChord(chord)) {
        return res.status(400).json({ error: "chord are not in the right format! refer to the valid chord list" })
    }

    const result = generateNextChord(chord);

    res.json({
        input: chord,
        generated: result
    });
}

export function getEveryChord(req: Request, res: Response) {
    res.json({allChords:getAllChords()});
}