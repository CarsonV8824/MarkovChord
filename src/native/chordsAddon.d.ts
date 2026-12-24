declare module '*.node' {
    const addon: {
        generateNextChord(chord: string): string;
        validChord(chord: string): boolean;
        getAllChords(): string[];
        generateNextCustomChord(inputChords:string, inputChordsList:string ): string;
    };

    export default addon;
}