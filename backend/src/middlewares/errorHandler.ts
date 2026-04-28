import { Request, Response, NextFunction } from "express";
import { env } from "../config/env";

export class AppError extends Error {
    constructor(
        public message: string,
        public statusCode: number = 500
    ) {
        super(message);
        this.name = "AppError";
        Error.captureStackTrace(this, this.constructor);
    }
}

/**
 * Wraps async route handlers so unhandled promise rejections
 * are forwarded to the global error handler automatically.
 * Usage: router.get("/", catchAsync(async (req, res) => { ... }))
 */
export const catchAsync =
    (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
        (req: Request, res: Response, next: NextFunction): void => {
            fn(req, res, next).catch(next);
        };

/**
 * Global error handler — must be registered LAST in Express middleware chain.
 */
export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: NextFunction
): void => {
    // Known operational errors
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
        return;
    }

    // Prisma unique constraint violation (e.g., duplicate email)
    if ((err as { code?: string }).code === "P2002") {
        res.status(409).json({
            success: false,
            message: "A record with that value already exists.",
        });
        return;
    }

    // Unknown errors — log and return a safe generic message
    console.error("Unhandled error:", err);
    res.status(500).json({
        success: false,
        message: "Internal server error",
        ...(env.NODE_ENV === "development" && { stack: err.stack }),
    });
};