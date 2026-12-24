import addon from '../native/addon.node';

export function generateNextChord(chord: string): string {
    return addon.generateNextChord(chord);
}

export function validChord(chord: string): boolean {
    return addon.validChord(chord);
}

export function getAllChords(): string[] {
    return addon.getAllChords();
}

export function generateNextCustomChord(inputChords:string, inputChordsList:string ):string {
    return addon.generateNextCustomChord(inputChords, inputChordsList);
}