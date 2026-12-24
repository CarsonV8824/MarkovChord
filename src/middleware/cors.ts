import cors from "cors";
import type { NextFunction, Request, Response } from "express";

export const publicCors = cors({
    origin: "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"]
});

const websiteCorsHeaders = cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
});

export function websiteCors(req: Request, res: Response, next: NextFunction) {
    const origin = req.header("origin");
    if (!origin || origin !== "http://localhost:3000") {
        return res.status(403).json({
            error: "This endpoint must be used from the website"
        });
    }

    websiteCorsHeaders(req, res, next);
}