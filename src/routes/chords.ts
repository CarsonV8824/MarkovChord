import express from 'express';
import { generateChord, getEveryChord, generateCustomChords, getChordProp } from '../controllers/chordController.js';
import { generateLimiter, getAllChordsLimiter } from '../middleware/limiters.js';

import { publicCors, websiteCors } from '../middleware/cors.js';

const chordRouter = express.Router();

chordRouter.post('/generate', publicCors, generateLimiter, generateChord);

chordRouter.get("/allChords", publicCors, getAllChordsLimiter, getEveryChord)

chordRouter.post("/customGenerate", websiteCors, generateLimiter, generateCustomChords)

chordRouter.post("/probabilities", publicCors, generateLimiter, getChordProp)
chordRouter.post("/properties", publicCors, generateLimiter, getChordProp)

export default chordRouter;