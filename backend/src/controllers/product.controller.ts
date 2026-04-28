import { Request, Response } from "express";
import { catchAsync } from "../middlewares/errorHandler";
import { createProduct, getProducts, getProductById } from "../services/product.service";
import type { CreateProductInput } from "../middlewares/validate.schemas";

export const createProductHandler = catchAsync(async (req: Request, res: Response) => {
    const product = await createProduct(req.body as CreateProductInput, req.user!.id);
    res.status(201).json({ success: true, data: product });
});

export const getProductsHandler = catchAsync(async (req: Request, res: Response) => {
    const { categoryId, city, search, minPrice, maxPrice, page, limit } = req.query;

    const result = await getProducts({
        categoryId: categoryId as string | undefined,
        city: city as string | undefined,
        search: search as string | undefined,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
        page: page ? parseInt(page as string, 10) : 1,
        limit: limit ? parseInt(limit as string, 10) : 20,
    });

    res.status(200).json({ success: true, ...result });
});

export const getProductByIdHandler = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const product = await getProductById(id);
    res.status(200).json({ success: true, data: product });
});