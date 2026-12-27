console.log("loaded");

const formElement = document.getElementById("chordForm");
if (!(formElement instanceof HTMLFormElement)) {
    throw new Error("Chord generator form is missing");
}
const form = formElement;

const chordAddElement = document.getElementById("centerChords");
if (!(chordAddElement instanceof HTMLUListElement)) {
    throw new Error("Chord list is missing");
}
const chordAdd = chordAddElement;

const chordInputElement = document.getElementById("chord");
if (!(chordInputElement instanceof HTMLInputElement)) {
    throw new Error("Chord input is missing");
}
const chordInput = chordInputElement;

const chordAmountElement = document.getElementById("chordAmount");
if (!(chordAmountElement instanceof HTMLInputElement)) {
    throw new Error("Chord amount input is missing");
}
const chordAmountInput = chordAmountElement;

/** @type {string[]} */
let generatedChords = JSON.parse(localStorage.getItem("genChords") || "[]");

function addChordToHtml() {
    chordAdd.innerHTML = '';
    generatedChords.forEach((chord) => {
        const chordElement = document.createElement("li");
        chordElement.textContent = chord;
        chordAdd.appendChild(chordElement);
    });
}

if (generatedChords) {
    addChordToHtml();
}

form.addEventListener("submit", async (event) => {
    try {
        event.preventDefault();

        const chord = chordInput.value.split(" ");
        if (!chord) {
            throw new Error("Enter A Valid Progression");
        }
        const ChordCount = chordAmountInput.value === "" ? 1 : Number(chordAmountInput.value);
        // console.log(chord);
        let genChord = chord.join(",");
        for (let i = 0; i < ChordCount; i++) {

            const response = await fetch("/api/chords/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chord: chord
                })
            });

            const data = await response.json();
            if (response.status == 429)
            {
                throw new Error("Come back later to generate more chords");
            }
            if (!response.ok) {
                throw new Error(data.error || `Request failed (${response.status})`)
            }

            genChord += "," + data.generated;
        }
        generatedChords.push(genChord);

        // console.log(data);
        addChordToHtml();

        localStorage.setItem("genChords", JSON.stringify(generatedChords))
    } catch (error) {
        console.error(error);
        alert(error instanceof Error ? error.message : "Something went wrong");
    }
})

