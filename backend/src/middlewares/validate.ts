import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

/**
 * Generic Zod validation middleware.
 * Usage: router.post("/route", validate(mySchema), controller)
 */
export const validate =
    (schema: ZodSchema) =>
        (req: Request, res: Response, next: NextFunction): void => {
            const result = schema.safeParse(req.body);

            if (!result.success) {
                // Flatten errors into a clean { field: message } map
                const errors = result.error.flatten().fieldErrors;
                res.status(400).json({ success: false, errors });
                return;
            }

            // Replace req.body with the parsed (and typed) data
            req.body = result.data;
            next();
        };