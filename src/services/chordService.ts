import { createRequire } from 'node:module';
import type nativeAddon from '../native/addon.node';

const addon = createRequire(import.meta.url)('../../build/Release/addon.node') as typeof nativeAddon;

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

export function getChordPropablitiesOnCertainChords(chord: string): Record<string, number> {
    return addon.getChordPropablitiesOnCertainChords(chord);
}