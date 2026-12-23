console.log("loaded");

const form = document.getElementById("chordForm");

const chordAdd = document.getElementById("centerChords")
let generatedChords = JSON.parse(localStorage.getItem("genChords")) || [];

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

        const chord = document.getElementById("chord").value.split(" ");
        if (!chord) {
            throw new Error("Enter A Valid Progression");
        }
        const ChordCount = document.getElementById("chordAmount").value || 1;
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

