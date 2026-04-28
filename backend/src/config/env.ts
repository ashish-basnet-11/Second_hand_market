import dotenv from "dotenv";
dotenv.config();

// Fail fast: required vars
const required = ["DATABASE_URL", "JWT_SECRET", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"] as const;
for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

// Validate JWT_EXPIRES_IN
const expiresIn = process.env.JWT_EXPIRES_IN ?? "7d";

if (!/^(\d+)([smhd])$/.test(expiresIn)) {
    throw new Error(
        "Invalid JWT_EXPIRES_IN format. Use values like '7d', '1h', '30m'"
    );
}

export const env = {
    DATABASE_URL: process.env.DATABASE_URL as string,
    JWT_SECRET: process.env.JWT_SECRET as string,
    JWT_EXPIRES_IN: expiresIn,
    PORT: parseInt(process.env.PORT ?? "5000", 10),
    NODE_ENV: process.env.NODE_ENV ?? "development",
    FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:3000",
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY as string,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET as string,
} as const;