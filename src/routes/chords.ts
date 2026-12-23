import express from 'express';
import { generateChord, getEveryChord } from '../controllers/chordController.js';
import { generateLimiter, getAllChordsLimiter } from '../middleware/limiters.js';

const chordRouter = express.Router();

chordRouter.post('/generate',generateLimiter, generateChord);

chordRouter.get("/allChords",getAllChordsLimiter, getEveryChord)

export default chordRouter;