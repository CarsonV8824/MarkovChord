console.log("chord player loaded");

(() => {
    /** @type {Record<string, number>} */
    const pitchClasses = {
        C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3,
        E: 4, Fb: 4, "E#": 5, F: 5, "F#": 6, Gb: 6,
        G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10,
        B: 11, Cb: 11, "B#": 0
    };

    const pitchNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

    /** @param {string} chordName @returns {number[]} */
    function getChordIntervals(chordName) {
        const slashIndex = chordName.indexOf("/");
        const chordOnly = slashIndex >= 0 ? chordName.slice(0, slashIndex) : chordName;
        const suffix = chordOnly.replace(/^([A-G](?:#|b)?)/, "").toLowerCase();

        if (suffix.includes("dim7") || suffix.includes("o7")) {
            return [0, 3, 6, 9];
        }
        if (suffix.includes("dim9") || suffix.includes("dd9") || suffix.includes("dimb9")) {
            return [0, 3, 6, 9, 13];
        }
        if (suffix.includes("dim") || suffix.includes("diminished") || suffix.includes("b5")) {
            return [0, 3, 6];
        }
        if (suffix.includes("sus2")) {
            const base = suffix.includes("7") ? [0, 2, 7, 10] : [0, 2, 7];
            return suffix.includes("maj") ? [0, 2, 7, 11] : base;
        }
        if (suffix.includes("sus4") || suffix.includes("sus")) {
            const base = suffix.includes("7") ? [0, 5, 7, 10] : [0, 5, 7];
            return suffix.includes("maj") ? [0, 5, 7, 11] : base;
        }
        if (suffix.includes("ag") || suffix.includes("aug") || suffix.includes("#5")) {
            if (suffix.includes("maj") && (suffix.includes("7") || suffix.includes("9"))) {
                return suffix.includes("9") ? [0, 4, 8, 11, 14] : [0, 4, 8, 11];
            }
            return [0, 4, 8];
        }
        if (suffix.includes("no3d") || suffix.includes("5")) {
            return [0, 7];
        }

        const isMinor = suffix.includes("min") || suffix.includes("-");

        if (isMinor && suffix.includes("maj7")) {
            return [0, 3, 7, 11];
        }
        if (suffix.includes("maj13") || suffix.includes("maj11") || suffix.includes("maj911") || suffix.includes("maj#9")) {
            if (suffix.includes("maj13")) return [0, 4, 7, 11, 14, 21];
            if (suffix.includes("maj911") || suffix.includes("maj#911")) return [0, 4, 7, 11, 14, 18];
            if (suffix.includes("maj#9")) return [0, 4, 7, 11, 15];
            return [0, 4, 7, 11, 14, 17];
        }
        if (suffix.includes("maj9") || (suffix.includes("maj") && suffix.includes("9"))) {
            return [0, 4, 7, 11, 14];
        }
        if (suffix.includes("maj7") || (suffix.includes("maj") && suffix.includes("7"))) {
            return [0, 4, 7, 11];
        }

        if (isMinor && suffix.includes("13")) {
            return [0, 3, 7, 10, 14, 21];
        }
        if (isMinor && suffix.includes("11")) {
            return [0, 3, 7, 10, 14, 17];
        }
        if (isMinor && suffix.includes("9")) {
            return [0, 3, 7, 10, 14];
        }
        if (isMinor && suffix.includes("7")) {
            return [0, 3, 7, 10];
        }
        if (isMinor && suffix.includes("add13")) {
            return [0, 3, 7, 21];
        }
        if (isMinor && suffix.includes("add11")) {
            return [0, 3, 7, 17];
        }
        if (isMinor && suffix.includes("add9")) {
            return [0, 3, 7, 14];
        }
        if (isMinor) {
            return [0, 3, 7];
        }

        if (suffix.includes("add13")) {
            return [0, 4, 7, 21];
        }
        if (suffix.includes("13") || suffix.includes("b9") || suffix.includes("#9")) {
            if (suffix.includes("b9")) return [0, 4, 7, 10, 13, 21];
            if (suffix.includes("#9")) return [0, 4, 7, 10, 15, 21];
            return [0, 4, 7, 10, 14, 21];
        }
        if (suffix.includes("11") || suffix.includes("add11")) {
            return suffix.includes("add11") ? [0, 4, 7, 17] : [0, 4, 7, 10, 14, 17];
        }
        if (suffix.includes("9") || suffix.includes("add9")) {
            return suffix.includes("add9") ? [0, 4, 7, 14] : [0, 4, 7, 10, 14];
        }
        if (suffix.includes("7")) {
            return [0, 4, 7, 10];
        }
        return [0, 4, 7];
    }

    /** @param {string} chordName @returns {string[]} */
    function chordToNotes(chordName) {
        const slashIndex = chordName.indexOf("/");
        const name = slashIndex >= 0 ? chordName.slice(0, slashIndex) : chordName;
        const bassName = slashIndex >= 0 ? chordName.slice(slashIndex + 1) : "";
        const match = name.match(/^([A-G](?:#|b)?)/);
        if (!match) {
            return [];
        }

        const rootPitchClass = pitchClasses[match[1]];
        if (rootPitchClass === undefined) {
            return [];
        }

        const rootMidi = 48 + rootPitchClass;
        const notes = getChordIntervals(name).map((interval) => {
            const midi = rootMidi + interval;
            const octave = Math.floor(midi / 12) - 1;
            return `${pitchNames[midi % 12]}${octave}`;
        });

        if (bassName) {
            const bassMatch = bassName.match(/^([A-G](?:#|b)?)/);
            if (bassMatch && pitchClasses[bassMatch[1]] !== undefined) {
                const bassMidi = 36 + pitchClasses[bassMatch[1]];
                const bassOctave = Math.floor(bassMidi / 12) - 1;
                const bassNote = `${pitchNames[bassMidi % 12]}${bassOctave}`;
                if (!notes.includes(bassNote)) {
                    notes.unshift(bassNote);
                }
            }
        }

        return notes;
    }

    const progressionsElement = document.getElementById("centerChords");
    const playElement = document.getElementById("playButton");

    if (!(progressionsElement instanceof HTMLUListElement) || !(playElement instanceof HTMLButtonElement)) {
        throw new Error("Chord player controls are missing");
    }

    /** @type {HTMLUListElement} */
    const progressions = progressionsElement;
    /** @type {HTMLButtonElement} */
    const playButton = playElement;

    /** @type {any} */
    const tone = (/** @type {any} */ (window)).Tone;

    const piano = new tone.Sampler({
        urls: {
            C4: "C4.mp3",
            "D#4": "Ds4.mp3",
            "F#4": "Fs4.mp3",
            A4: "A4.mp3"
        },
        release: 1,
        baseUrl: "https://tonejs.github.io/audio/salamander/"
    }).toDestination();

    let selectedProgression = "";
    /** @type {HTMLLIElement|null} */
    let selectedChordElement = null;

    function clearSelection() {
        if (selectedChordElement) {
            selectedChordElement.classList.remove("selected");
            selectedChordElement.setAttribute("aria-pressed", "false");
        }
        selectedChordElement = null;
        selectedProgression = "";
        playButton.disabled = true;
    }

    /** @param {HTMLLIElement} chordElement */
    function selectProgression(chordElement) {
        if (selectedChordElement) {
            selectedChordElement.classList.remove("selected");
            selectedChordElement.setAttribute("aria-pressed", "false");
        }

        selectedChordElement = chordElement;
        selectedProgression = chordElement.dataset.progression || "";
        chordElement.classList.add("selected");
        chordElement.setAttribute("aria-pressed", "true");
        playButton.disabled = !selectedProgression;
    }

    progressions.addEventListener("click", (event) => {
        const target = event.target;
        if (target instanceof HTMLLIElement) {
            selectProgression(target);
        }
    });

    progressions.addEventListener("keydown", (event) => {
        const target = event.target;
        if (target instanceof HTMLLIElement && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            selectProgression(target);
        }
    });

    playButton.addEventListener("click", async () => {
        if (!selectedProgression || !tone) {
            return;
        }

        try {
            await tone.start();
            await tone.loaded();

            const chordNames = selectedProgression
                .split(/[\s,]+/)
                .map((chordName) => chordName.trim())
                .filter(Boolean);
            const startTime = tone.now() + 0.05;

            chordNames.forEach((chordName, index) => {
                const notes = chordToNotes(chordName);
                if (notes.length > 0) {
                    piano.triggerAttackRelease(notes, 1.1, startTime + index * 0.72);
                }
            });

            playButton.classList.add("is-playing");
            playButton.textContent = "Playing";
            window.setTimeout(() => {
                playButton.classList.remove("is-playing");
                playButton.textContent = "Play";
            }, Math.max(700, chordNames.length * 720));
        } catch (error) {
            console.error(error);
            alert("The piano sound could not be loaded. Check your internet connection and try again.");
        }
    });

    (/** @type {any} */ (window)).ChordPlayer = {
        clearSelection,
        updatePlayButton: () => {
            playButton.disabled = !selectedProgression;
        }
    };
})();
