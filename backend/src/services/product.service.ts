import { prisma } from "../config/db";
import { AppError } from "../middlewares/errorHandler";
import type { CreateProductInput } from "../middlewares/validate.schemas";

// Fields to select for product listings (avoids overfetching)
const productSelect = {
    id: true,
    title: true,
    description: true,
    price: true,
    condition: true,
    images: true,
    lat: true,
    lng: true,
    city: true,
    isActive: true,
    createdAt: true,
    seller: {
        select: { id: true, name: true, avatar: true, phone: true },
    },
    category: {
        select: { id: true, name: true, slug: true },
    },
} as const;

// ─── Service Methods ─────────────────────────────────────────────────────────

export const createProduct = async (data: CreateProductInput, sellerId: string) => {
    // Verify the category exists before creating
    const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
    if (!category) throw new AppError("Category not found.", 404);

    return prisma.product.create({
        data: {
            ...data,
            sellerId,
        },
        select: productSelect,
    });
};

export const getProducts = async (filters: {
    categoryId?: string;
    city?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
}) => {
    const { categoryId, city, search, minPrice, maxPrice, page = 1, limit = 20 } = filters;
    const skip = (page - 1) * limit;

    const where = {
        isActive: true,
        ...(categoryId && { categoryId }),
        ...(city && { city: { contains: city, mode: "insensitive" as const } }),
        ...(search && {
            OR: [
                { title: { contains: search, mode: "insensitive" as const } },
                { description: { contains: search, mode: "insensitive" as const } },
            ],
        }),
        ...(minPrice !== undefined || maxPrice !== undefined
            ? { price: { gte: minPrice, lte: maxPrice } }
            : {}),
    };

    const [products, total] = await prisma.$transaction([
        prisma.product.findMany({
            where,
            select: productSelect,
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),
        prisma.product.count({ where }),
    ]);

    return {
        products,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

export const getProductById = async (id: string) => {
    const product = await prisma.product.findUnique({
        where: { id },
        select: productSelect,
    });

    if (!product) {
        throw new AppError("Product not found.", 404);
    }

    return product;
};