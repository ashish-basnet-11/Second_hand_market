import { z } from "zod";
import { Condition } from "@prisma/client";

// ─── Auth ────────────────────────────────────────────────────────────────────

export const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    phone: z.string().optional(),
});

export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

// ─── Products ────────────────────────────────────────────────────────────────

export const createProductSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    price: z.number().positive("Price must be positive"),
    condition: z.nativeEnum(Condition),
    images: z.array(z.string().url("Each image must be a valid URL")).min(1, "At least one image is required"),
    categoryId: z.string().cuid("Invalid category ID"),
    lat: z.number().optional(),
    lng: z.number().optional(),
    city: z.string().optional(),
});

// ─── Inferred Types ──────────────────────────────────────────────────────────

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;