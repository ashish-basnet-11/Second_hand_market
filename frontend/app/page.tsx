"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import api from "@/lib/api";
import type { Product, ProductsResponse } from "@/types";

export default function HomePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get<ProductsResponse>("/products?limit=8");
            setProducts(response.data.products);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
                <Container>
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Buy & Sell Second-Hand Products
                        </h1>
                        <p className="text-xl mb-8 text-primary-100">
                            Nepal's most trusted marketplace for pre-owned items. Find great deals or sell your unused items today.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/products">
                                <Button size="lg" variant="secondary">
                                    Browse Products
                                </Button>
                            </Link>
                            <Link href="/products/create">
                                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-600">
                                    Sell an Item
                                </Button>
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Categories Section */}
            <section className="py-12 bg-gray-50">
                <Container>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {[
                            { name: "Electronics", icon: "📱", slug: "electronics" },
                            { name: "Vehicles", icon: "🚗", slug: "vehicles" },
                            { name: "Real Estate", icon: "🏠", slug: "real-estate" },
                            { name: "Fashion", icon: "👕", slug: "fashion-apparel" },
                            { name: "Home & Garden", icon: "🛋️", slug: "home-garden" },
                        ].map((category) => (
                            <Link
                                key={category.slug}
                                href={`/products?category=${category.slug}`}
                                className="bg-white p-6 rounded-lg border border-gray-200 hover:border-primary-500 hover:shadow-md transition-all text-center group"
                            >
                                <div className="text-4xl mb-2">{category.icon}</div>
                                <h3 className="font-medium text-gray-900 group-hover:text-primary-600">
                                    {category.name}
                                </h3>
                            </Link>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Recent Listings */}
            <section className="py-16">
                <Container>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Recent Listings</h2>
                        <Link href="/products">
                            <Button variant="ghost">View All →</Button>
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <Spinner size="lg" />
                        </div>
                    ) : (
                        <ProductGrid products={products} />
                    )}
                </Container>
            </section>

            <Footer />
        </div>
    );
}