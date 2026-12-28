declare module '*.node' {
    const addon: {
        generateNextChord(chord: string): string;
        validChord(chord: string): boolean;
        getAllChords(): string[];
        generateNextCustomChord(inputChords:string, inputChordsList:string ): string;
        getChordPropablitiesOnCertainChords(chord: string): Record<string, number>;
    };

    export default addon;
}