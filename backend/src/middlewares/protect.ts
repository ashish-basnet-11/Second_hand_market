import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { prisma } from "../config/db";

// Augment the Express Request type to carry the authenticated user
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                name: string;
            };
        }
    }
}

interface JwtPayload {
    id: string;
    iat: number;
    exp: number;
}

/**
 * Protects routes by verifying the JWT stored in the httpOnly cookie.
 * Attaches the full user object to req.user on success.
 */
export const protect = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const token = req.cookies?.token as string | undefined;

    if (!token) {
        res.status(401).json({ success: false, message: "Not authenticated. Please log in." });
        return;
    }

    try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

        // Verify user still exists in DB (handles deleted account edge case)
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: { id: true, email: true, name: true },
        });

        if (!user) {
            res.status(401).json({ success: false, message: "User no longer exists." });
            return;
        }

        req.user = user;
        next();
    } catch {
        res.status(401).json({ success: false, message: "Invalid or expired token." });
    }
};