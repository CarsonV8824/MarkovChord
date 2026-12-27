import cors from "cors";
import type { NextFunction, Request, Response } from "express";
import { websiteOrigin } from "../config.js";

export const publicCors = cors({
    origin: "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"]
});

const websiteCorsHeaders = cors({
    origin: websiteOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
});

export function websiteCors(req: Request, res: Response, next: NextFunction) {
    const origin = req.header("origin");
    if (!origin || origin !== websiteOrigin) {
        return res.status(403).json({
            error: "This endpoint must be used from the website"
        });
    }

    websiteCorsHeaders(req, res, next);
}