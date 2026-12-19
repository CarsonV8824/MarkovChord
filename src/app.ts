import express from "express";
import path from 'path';
import { fileURLToPath } from 'url';
import chordRouter from "./routes/chords.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use('/api/chords', chordRouter);
app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/', (req, res) => {
    res.render('index', {
        title: 'Chord Generator',
        chords: ['Cmaj7', 'Am7', 'Fmaj7', 'G7']
    });
});

export default app;