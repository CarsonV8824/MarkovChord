import express from 'express';
import { generateChord, getEveryChord } from '../controllers/chordController.ts';

const router = express.Router();

router.post('/generate', generateChord);

router.get("/allChords", getEveryChord)

export default router;