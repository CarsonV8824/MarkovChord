const addon = require("../cpp/addon.node");

let testChords: string = "C G Aminmaj7 Fmaj7";
let testArray: string[] = testChords.split(" ");
console.log(testArray);

let validProgression:boolean = addon.validChord(testChords);
console.log(validProgression)

for (let i = 0; i < 100; i++) {
    const chord = addon.generateNextChord("C G A F");
    console.log(chord);
}


