import {rateLimit} from 'express-rate-limit';

export const generateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    limit: 100,               // 100 requests per window
    message: {
        error: "Too many requests. Try again later."
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

export const getAllChordsLimiter= rateLimit({
        windowMs: 1 * 60 * 1000, // 1 minute
    limit: 5,               // 5 requests per window
    message: {
        error: "Too many requests. Try again later."
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
})