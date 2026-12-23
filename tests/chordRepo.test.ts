import { test } from 'node:test';
import assert from 'node:assert';

import { getAllChordData, getTopTenMostGeneratedChords } from '../src/database/chordRepo.ts';

test("getAllChordData", () =>{
    assert.strictEqual(getAllChordData(), [ { date: '2026-12-23', dateCount: 21 } ])
})

test("getTopTenMostGeneratedChords", ()=>{
    assert.strictEqual()
})