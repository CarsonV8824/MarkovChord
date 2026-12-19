declare module '*.node' {
    const addon: {
        generateNextChord(chord: string): string;
        validChord(chord: string): boolean;
        getAllChords(): string[];
    };

    export default addon;
}