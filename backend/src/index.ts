import "./config/env"; // Validates env vars before anything else runs
import app from "./app";
import { env } from "./config/env";
import { prisma } from "./config/db";

const start = async () => {
    try {
        await prisma.$connect();
        console.log("✅ Database connected");

        app.listen(env.PORT, () => {
            console.log(`🚀 Server running on http://localhost:${env.PORT}`);
            console.log(`   Environment: ${env.NODE_ENV}`);
        });
    } catch (err) {
        console.error("❌ Failed to start server:", err);
        process.exit(1);
    }
};

// Graceful shutdown
process.on("SIGTERM", async () => {
    await prisma.$disconnect();
    console.log("Server shut down gracefully.");
    process.exit(0);
});

start();