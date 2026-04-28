import { Request, Response } from "express";
import { catchAsync } from "../middlewares/errorHandler";
import { registerUser, loginUser } from "../services/auth.service";
import { env } from "../config/env";
import type { RegisterInput, LoginInput } from "../middlewares/validate.schemas";

// Cookie options — httpOnly prevents JS access, sameSite adds CSRF protection
const cookieOptions = {
    httpOnly: true,
    secure: env.NODE_ENV === "production", // HTTPS only in prod
    sameSite: "lax" as const,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
};

export const register = catchAsync(async (req: Request, res: Response) => {
    const { user, token } = await registerUser(req.body as RegisterInput);

    res
        .cookie("token", token, cookieOptions)
        .status(201)
        .json({ success: true, data: user });
});

export const login = catchAsync(async (req: Request, res: Response) => {
    const { user, token } = await loginUser(req.body as LoginInput);

    res
        .cookie("token", token, cookieOptions)
        .status(200)
        .json({ success: true, data: user });
});

export const logout = (_req: Request, res: Response): void => {
    res
        .clearCookie("token", cookieOptions)
        .status(200)
        .json({ success: true, message: "Logged out successfully." });
};

export const getMe = catchAsync(async (req: Request, res: Response) => {
    // req.user is attached by the protect middleware
    res.status(200).json({ success: true, data: req.user });
});