import express from 'express';
import { generateChord } from '../controllers/chordController.ts';

const router = express.Router();

router.post('/generate', generateChord);

router.get("allChords",)

export default router;