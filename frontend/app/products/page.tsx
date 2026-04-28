"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import api from "@/lib/api";
import type { Product, ProductsResponse } from "@/types";

export default function ProductsPage() {
    const searchParams = useSearchParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0,
    });

    useEffect(() => {
        fetchProducts();
    }, [searchParams]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (searchParams.get("category")) params.set("categoryId", searchParams.get("category")!);
            if (searchParams.get("city")) params.set("city", searchParams.get("city")!);
            if (searchParams.get("search")) params.set("search", searchParams.get("search")!);
            params.set("page", searchParams.get("page") || "1");

            const response = await api.get<ProductsResponse>(`/products?${params.toString()}`);
            setProducts(response.data.products);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage.toString());
        window.history.pushState({}, "", `?${params.toString()}`);
        fetchProducts();
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <Container className="py-8 flex-1">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Browse Products</h1>
                    <p className="text-gray-600 mt-2">
                        {pagination.total} {pagination.total === 1 ? "product" : "products"} available
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <Spinner size="lg" />
                    </div>
                ) : (
                    <>
                        <ProductGrid products={products} />

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="flex justify-center gap-2 mt-8">
                                <Button
                                    variant="outline"
                                    disabled={pagination.page === 1}
                                    onClick={() => handlePageChange(pagination.page - 1)}
                                >
                                    Previous
                                </Button>
                                <span className="px-4 py-2 text-gray-700">
                                    Page {pagination.page} of {pagination.totalPages}
                                </span>
                                <Button
                                    variant="outline"
                                    disabled={pagination.page === pagination.totalPages}
                                    onClick={() => handlePageChange(pagination.page + 1)}
                                >
                                    Next
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </Container>

            <Footer />
        </div>
    );
}