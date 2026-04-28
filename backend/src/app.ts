import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { errorHandler } from "./middlewares/errorHandler";
import authRoutes from "./routes/auth.routes";
import productRoutes from "./routes/product.routes";
import categoryRoutes from "./routes/category.routes";
import cloudinaryRoutes from "./routes/cloudinary.routes";

const app = express();

// ─── Security & Parsing Middleware ────────────────────────────────────────────

app.use(
    cors({
        origin: env.FRONTEND_URL,
        credentials: true, // Required for cookies to be sent cross-origin
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Parses cookies into req.cookies

// ─── Routes ───────────────────────────────────────────────────────────────────

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cloudinary", cloudinaryRoutes);

// Health check
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Catch-all for undefined routes
app.all("*", (_req, res) => {
    res.status(404).json({ success: false, message: "Route not found." });
});

// ─── Global Error Handler (must be last) ─────────────────────────────────────
app.use(errorHandler);

export default app;