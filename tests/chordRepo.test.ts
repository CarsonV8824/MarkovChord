import { describe, it, expect } from 'vitest';

import {
    getTopTenMostGeneratedChords
} from '../src/database/chordRepo.js';

import { generateNextCustomChord } from "../src/services/chordService.js"

describe("Chord Repository", () => {

    it("getTopTenMostGeneratedChords", () => {
        const result = getTopTenMostGeneratedChords();

        expect(result).toHaveLength(10);
    });

    it("customChordGenerator", () => {
        const chords: string = [
            "C", "Cm", "C7", "Cmaj7", "Cm7",
            "Cmaj9", "Cm9", "C9", "C11", "C13",
            "Cdim", "Cdim7", "Caug", "Csus2", "Csus4",
            "Cadd9", "Cmadd9", "Cm6", "C6", "C7sus4",
            "D", "Dm", "D7", "Dmaj7", "Dm7",
            "Dmaj9", "Dm9", "D9", "D11", "D13",
            "Ddim", "Ddim7", "Daug", "Dsus2", "Dsus4",
            "Dadd9", "Dmadd9", "Dm6", "D6", "D7sus4",
            "E", "Em", "E7", "Emaj7", "Em7",
            "Emaj9", "Em9", "E9", "E11", "E13",
            "Edim", "Edim7", "Eaug", "Esus2", "Esus4",
            "Eadd9", "Emadd9", "Em6", "E6", "E7sus4",
            "F", "Fm", "F7", "Fmaj7", "Fm7",
            "Fmaj9", "Fm9", "F9", "F11", "F13",
            "Fdim", "Fdim7", "Faug", "Fsus2", "Fsus4",
            "Fadd9", "Fmadd9", "Fm6", "F6", "F7sus4",
            "G", "Gm", "G7", "Gmaj7", "Gm7",
            "Gmaj9", "Gm9", "G9", "G11", "G13"
        ].join(" ");
        const result: string = generateNextCustomChord("C G A F E", chords)
        console.log(result);
        expect(result).toBeTypeOf('string');
    })

});