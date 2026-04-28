import { Request, Response } from "express";
import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env";

/**
 * Generates a signed upload signature for Cloudinary.
 * This ensures that only authenticated users can upload images.
 */
export const getSignature = async (req: Request, res: Response) => {
    try {
        const timestamp = Math.round(new Date().getTime() / 1000);
        
        const signature = cloudinary.utils.api_sign_request(
            {
                timestamp: timestamp,
                folder: "products",
            },
            env.CLOUDINARY_API_SECRET
        );

        res.status(200).json({
            success: true,
            data: {
                signature,
                timestamp,
                apiKey: env.CLOUDINARY_API_KEY,
            },
        });
    } catch (error) {
        console.error("Error generating Cloudinary signature:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
