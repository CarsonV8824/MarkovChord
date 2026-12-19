import addon from '../native/chordAddon.node';

export function generateNextChord(chord: string): string {
    return addon.generateNextChord(chord);
}

export function validChord(chord: string): boolean {
    return addon.validChord(chord);
}

export function getAllChords(): string[] {
    return addon.getAllChords();
}