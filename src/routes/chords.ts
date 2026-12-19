import express from 'express';
import { generateChord, getEveryChord } from '../controllers/chordController.js';

const chordRouter = express.Router();

chordRouter.post('/generate', generateChord);

chordRouter.get("/allChords", getEveryChord)

export default chordRouter;