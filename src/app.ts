import express from "express";
import path from 'path';
import { fileURLToPath } from 'url';
import chordRouter from "./routes/chords.js";
import { getAllChordData, getTopTenMostGeneratedChords } from "./database/chordRepo.js";
import { getAllChords } from "./services/chordService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use('/api/chords', chordRouter);

app.use(express.static(path.join(__dirname, '../public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));


app.get('/', (req, res) => {
    res.render('index', {
        title: 'Chord Generator'
    });
});
app.get("/stats", (req, res) => {
    res.render("stats", {
        title: "Stats",
        frequencyUsed: getAllChordData(),
        mostCommonGeneratedChords: getTopTenMostGeneratedChords()
    });
})

app.get("/docs", (req, res) => {
    res.render("docs", {
        chordList: getAllChords()
    }
    )
})
export default app;