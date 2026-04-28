import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { prisma } from "../config/db";
import { env } from "../config/env";
import { AppError } from "../middlewares/errorHandler";
import type { RegisterInput, LoginInput } from "../middlewares/validate.schemas";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const signToken = (userId: string): string => {
    const options: SignOptions = {
        expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
    };

    return jwt.sign({ id: userId }, env.JWT_SECRET, options);
};

// Strip the password before returning user data to the client
const sanitizeUser = (user: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    avatar: string | null;
    createdAt: Date;
}) => user;

// ─── Service Methods ─────────────────────────────────────────────────────────

export const registerUser = async (data: RegisterInput) => {
    const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
    if (existingUser) throw new AppError("Email is already registered.", 409);

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            phone: data.phone,
        },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatar: true,
            createdAt: true,
        },
    });

    const token = signToken(user.id);
    return { user: sanitizeUser(user), token };
};

export const loginUser = async (data: LoginInput) => {
    // Fetch user including password for comparison
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user) throw new AppError("Invalid email or password.", 401);

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) throw new AppError("Invalid email or password.", 401);

    const { password: _, ...safeUser } = user;
    const token = signToken(user.id);
    return { user: safeUser, token };
};