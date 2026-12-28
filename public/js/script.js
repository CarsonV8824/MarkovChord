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

const clearElement = document.getElementById("clearBtn")
if (!(clearElement instanceof HTMLButtonElement)) {
    throw new Error("clear button not found")
}

const clearButton = clearElement;

const popElement = document.getElementById("popBtn")
if (!(popElement instanceof HTMLButtonElement)) {
    throw new Error("pop button not found")
}

const popButton = popElement;

/** @type {string[]} */
let generatedChords = JSON.parse(localStorage.getItem("genChords") || "[]");

const probabilityCache = new Map();

const chordTooltip = document.createElement("div");
/** @type {HTMLLIElement|null} */
let currentTooltipElement = null;
chordTooltip.className = "chord-tooltip";
chordTooltip.setAttribute("role", "tooltip");
chordTooltip.setAttribute("aria-hidden", "true");
document.body.appendChild(chordTooltip);

/** @param {HTMLLIElement} chordElement */
function showChordTooltip(chordElement) {
    const text = chordElement.dataset.tooltip;
    currentTooltipElement = chordElement;
    if (!text) {
        return;
    }

    chordTooltip.textContent = text;
    chordTooltip.classList.add("visible");
    chordTooltip.setAttribute("aria-hidden", "false");

    const rect = chordElement.getBoundingClientRect();
    const tooltipRect = chordTooltip.getBoundingClientRect();

    const gap = 8;
    let left = rect.left + 12;
    let top = rect.top - tooltipRect.height - gap;

    if (top < 8) {
        top = rect.bottom + gap;
    }

    left = Math.max(8, Math.min(left, window.innerWidth - tooltipRect.width - 8));
    top = Math.max(8, Math.min(top, window.innerHeight - tooltipRect.height - 8));

    chordTooltip.style.left = `${left}px`;
    chordTooltip.style.top = `${top}px`;
}

function hideChordTooltip() {
    currentTooltipElement = null;
    chordTooltip.classList.remove("visible");
    chordTooltip.setAttribute("aria-hidden", "true");
}

/** @type {Record<string, string>} */
const storedTooltipCache = JSON.parse(localStorage.getItem("chordTooltipCacheV2") || "{}");

/** @param {string} progression @param {string} tooltip */
function saveTooltipCache(progression, tooltip) {
    storedTooltipCache[progression] = tooltip;
    localStorage.setItem("chordTooltipCacheV2", JSON.stringify(storedTooltipCache));
}

/** @param {string} progression @returns {string[]} */
function splitProgression(progression) {
    return progression
        .split(/[\s,]+/)
        .map((chord) => chord.trim())
        .filter(Boolean);
}

/** @param {Record<string, number>} probabilities @param {string[]} chords */
function buildProbabilityTooltip(probabilities, chords) {
    const lines = [];

    for (let index = 0; index < chords.length - 1; index++) {
        const fromChord = chords[index];
        const toChord = chords[index + 1];
        const key = `${fromChord} -> ${toChord}`;
        const probability = probabilities[key];

        if (typeof probability === "number") {
            let displayProbability;
            if (probability <= 1) {
                const percentage = probability * 100;
                if (percentage === 0) {
                    displayProbability = "0.0%";
                } else if (percentage < 0.01) {
                    displayProbability = `${percentage.toFixed(4)}%`;
                } else if (percentage < 0.1) {
                    displayProbability = `${percentage.toFixed(3)}%`;
                } else if (percentage < 1) {
                    displayProbability = `${percentage.toFixed(2)}%`;
                } else {
                    displayProbability = `${percentage.toFixed(1)}%`;
                }
            } else {
                displayProbability = probability.toFixed(4);
            }
            lines.push(`${fromChord} → ${toChord}: ${displayProbability}`);
        }
    }

    return lines.length > 0 ? lines.join("\n") : "No probabilities available";
}

/** @param {HTMLLIElement} chordElement @param {string} progression */
async function loadProbabilityTooltip(chordElement, progression) {
    const chords = splitProgression(progression);
    if (chords.length < 2) {
        chordElement.dataset.tooltip = "At least two chords are needed";
        return;
    }

    const storedTooltip = storedTooltipCache[progression];
    if (storedTooltip) {
        chordElement.dataset.tooltip = storedTooltip;
        chordElement.dataset.tooltipLoaded = "true";
        return;
    }

    if (chordElement.dataset.tooltipLoaded === "true") {
        return;
    }

    chordElement.dataset.tooltip = "Loading probabilities...";

    try {
        let request = probabilityCache.get(progression);
        if (!request) {
            request = fetch("/api/chords/properties", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chords })
            }).then(async (response) => {
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.error || "Could not load probabilities");
                }
                return data.probabilities || data.generated || {};
            });
            probabilityCache.set(progression, request);
        }

        const probabilities = await request;
        const tooltip = buildProbabilityTooltip(probabilities, chords);
        chordElement.dataset.tooltip = tooltip;
        chordElement.dataset.tooltipLoaded = "true";
        saveTooltipCache(progression, tooltip);
        if (chordTooltip.classList.contains("visible") && currentTooltipElement === chordElement) {
            showChordTooltip(chordElement);
        }
    } catch (error) {
        console.error(error);
        probabilityCache.delete(progression);
        chordElement.dataset.tooltip = "Probability data unavailable";
        chordElement.dataset.tooltipLoaded = "false";
    }
}

function saveAndUpdateButtons() {
    localStorage.setItem("genChords", JSON.stringify(generatedChords));
    const hasChords = generatedChords.length > 0;
    clearButton.disabled = !hasChords;
    popButton.disabled = !hasChords;

    const chordPlayer = (/** @type {any} */ (window)).ChordPlayer;
    if (chordPlayer) {
        chordPlayer.updatePlayButton();
    }
}

clearButton.addEventListener("click", () => {
    generatedChords = [];
    chordAdd.innerHTML = '';

    const chordPlayer = (/** @type {any} */ (window)).ChordPlayer;
    if (chordPlayer) {
        chordPlayer.clearSelection();
    }
    saveAndUpdateButtons();
})

popButton.addEventListener("click", () => {
    generatedChords.pop();
    addChordToHtml();
    saveAndUpdateButtons();
})

function addChordToHtml() {
    chordAdd.innerHTML = '';

    const chordPlayer = (/** @type {any} */ (window)).ChordPlayer;
    if (chordPlayer) {
        chordPlayer.clearSelection();
    }

    generatedChords.forEach((chord) => {
        const chordElement = document.createElement("li");
        chordElement.textContent = chord;
        chordElement.dataset.progression = chord;
        chordElement.dataset.tooltip = storedTooltipCache[chord] || "Hover to load probabilities";
        chordElement.setAttribute("role", "button");
        chordElement.tabIndex = 0;
        chordElement.setAttribute("aria-pressed", "false");
        chordElement.addEventListener("mouseenter", () => {
            void loadProbabilityTooltip(chordElement, chord);
            showChordTooltip(chordElement);
        });
        chordElement.addEventListener("mousemove", () => {
            if (chordTooltip.classList.contains("visible")) {
                showChordTooltip(chordElement);
            }
        });
        chordElement.addEventListener("mouseleave", hideChordTooltip);
        chordElement.addEventListener("focus", () => {
            void loadProbabilityTooltip(chordElement, chord);
            showChordTooltip(chordElement);
        });
        chordElement.addEventListener("blur", hideChordTooltip);
        chordAdd.appendChild(chordElement);
    });

    saveAndUpdateButtons();
}

if (generatedChords) {
    addChordToHtml();
    saveAndUpdateButtons();
}

async function prefetchSavedTooltipCache() {
    for (const progression of new Set(generatedChords)) {
        if (storedTooltipCache[progression]) {
            continue;
        }

        const chords = splitProgression(progression);
        if (chords.length < 2) {
            continue;
        }

        try {
            const response = await fetch("/api/chords/properties", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chords })
            });
            const data = await response.json();

            if (!response.ok) {
                continue;
            }

            const probabilities = data.probabilities || data.generated || {};
            const tooltip = buildProbabilityTooltip(probabilities, chords);
            saveTooltipCache(progression, tooltip);

            chordAdd.querySelectorAll("li").forEach((chordElement) => {
                if (chordElement instanceof HTMLLIElement && chordElement.dataset.progression === progression) {
                    chordElement.dataset.tooltip = tooltip;
                    chordElement.dataset.tooltipLoaded = "true";
                    if (chordTooltip.classList.contains("visible") && currentTooltipElement === chordElement) {
                        showChordTooltip(chordElement);
                    }
                }
            });
        } catch (error) {
            console.error(error);
        }
    }
}

void prefetchSavedTooltipCache();

form.addEventListener("submit", async (event) => {
    try {
        event.preventDefault();

        const chord = chordInput.value.split(" ");
        if (!chord) {
            throw new Error("Enter A Valid Progression");
        }
        const ChordCount = chordAmountInput.value === "" ? 1 : Number(chordAmountInput.value);
        // console.log(chord);
        let genChord = chord.join(" ");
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

            genChord += " " + data.generated;
        }
        generatedChords.push(genChord);

        // console.log(data);
        addChordToHtml();

        saveAndUpdateButtons();
    } catch (error) {
        console.error(error);
        alert(error instanceof Error ? error.message : "Something went wrong");
    }
})

