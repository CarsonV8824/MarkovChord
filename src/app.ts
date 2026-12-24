import express from "express";
import session from "express-session";
import path from 'path';
import { fileURLToPath } from 'url';
import chordRouter from "./routes/chords.js";
import { getAllChordData, getTopTenMostGeneratedChords } from "./database/chordRepo.js";
import { getAllChords } from "./services/chordService.js";

import dotenv from "dotenv";
dotenv.config();

declare module "express-session" {
    interface SessionData {
        visits: number;
        userId?: number;
    }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(session({
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60,
        httpOnly: true
    }
}));

app.use(express.json());
app.use('/api/chords', chordRouter);

app.use(express.static(path.join(__dirname, '../public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));



app.get('/', (req, res) => {
    res.render('index', {
        title: 'Chord Generator'
    });
    req.session.visits = (req.session.visits || 0) + 1;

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