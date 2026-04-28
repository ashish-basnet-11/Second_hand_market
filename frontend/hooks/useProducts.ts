import { useState, useEffect } from "react";
import api from "@/lib/api";
import type { Product, ProductsResponse } from "@/types";

interface UseProductsOptions {
    categoryId?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
}

export function useProducts(options: UseProductsOptions = {}) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
    });

    useEffect(() => {
        fetchProducts();
    }, [options.categoryId, options.city, options.minPrice, options.maxPrice, options.page]);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);

        try {
            const params = new URLSearchParams();
            if (options.categoryId) params.set("categoryId", options.categoryId);
            if (options.city) params.set("city", options.city);
            if (options.minPrice !== undefined) params.set("minPrice", options.minPrice.toString());
            if (options.maxPrice !== undefined) params.set("maxPrice", options.maxPrice.toString());
            if (options.page) params.set("page", options.page.toString());
            if (options.limit) params.set("limit", options.limit.toString());

            const response = await api.get<ProductsResponse>(`/products?${params.toString()}`);
            setProducts(response.data.products);
            setPagination(response.data.pagination);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to fetch products");
        } finally {
            setLoading(false);
        }
    };

    return {
        products,
        loading,
        error,
        pagination,
        refetch: fetchProducts,
    };
}