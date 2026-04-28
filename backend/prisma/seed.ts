import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
    { name: "Electronics", slug: "electronics", icon: "📱" },
    { name: "Vehicles", slug: "vehicles", icon: "🚗" },
    { name: "Real Estate", slug: "real-estate", icon: "🏠" },
    { name: "Fashion & Apparel", slug: "fashion-apparel", icon: "👕" },
    { name: "Home & Garden", slug: "home-garden", icon: "🛋️" },
    { name: "Sports & Outdoors", slug: "sports-outdoors", icon: "⚽" },
    { name: "Books & Media", slug: "books-media", icon: "📚" },
    { name: "Toys & Games", slug: "toys-games", icon: "🎮" },
    { name: "Services", slug: "services", icon: "🔧" },
    { name: "Jobs", slug: "jobs", icon: "💼" },
];

async function seed() {
    console.log("🌱 Seeding categories...");

    for (const category of categories) {
        await prisma.category.upsert({
            where: { slug: category.slug },
            update: {},
            create: category,
        });
    }

    console.log("✅ Seeding complete!");
}

seed()
    .catch((e) => {
        console.error("❌ Seeding failed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });