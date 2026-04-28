"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { LoadingPage } from "@/components/ui/Spinner";
import { MapPin } from "lucide-react";
import {
    formatPrice,
    formatCondition,
    formatDate,
    getInitials,
} from "@/lib/utils";
import api from "@/lib/api";
import type { Product } from "@/types";

export default function ProductDetailPage() {
    const params = useParams();

    const [product, setProduct] = useState<Product | null>(null);
    const [recommendations, setRecommendations] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        if (params.id) {
            fetchProduct(params.id as string);
        }
    }, [params.id]);

    const fetchProduct = async (id: string) => {
        try {
            const res = await api.get(`/products/${id}`);
            setProduct(res.data.data);

            // fetch similar products
            try {
                const rec = await api.get(`/products?category=${res.data.data.category.id}`);
                setRecommendations(
                    rec.data.data.filter((p: Product) => p.id !== id).slice(0, 4)
                );
            } catch {
                setRecommendations([]);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingPage />;
    if (!product) return <div className="text-center py-20">Product not found</div>;

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <Container className="py-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-1 space-y-4">
                        {/* Main Image */}
                        <div className="bg-white p-2 rounded-lg border">
                            <div className="relative h-64">
                                <Image
                                    src={product.images[selectedImage]}
                                    alt={product.title}
                                    fill
                                    className="object-cover rounded"
                                />
                            </div>

                            {/* Thumbnails */}
                            <div className="flex gap-2 mt-2">
                                {product.images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className={`w-14 h-14 border rounded overflow-hidden ${selectedImage === i ? "border-blue-500" : ""
                                            }`}
                                    >
                                        <Image src={img} alt="" width={56} height={56} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Seller */}
                        <div className="bg-white p-4 rounded-lg border">
                            <div className="flex items-center gap-3 mb-3">
                                {product.seller.avatar ? (
                                    <Image
                                        src={product.seller.avatar}
                                        alt=""
                                        width={40}
                                        height={40}
                                        className="rounded-full"
                                    />
                                ) : (
                                    <div className="w-10 h-10 bg-primary-600 text-white flex items-center justify-center rounded-full">
                                        {getInitials(product.seller.name)}
                                    </div>
                                )}
                                <div>
                                    <p className="font-medium">{product.seller.name}</p>
                                    <p className="text-xs text-gray-500">
                                        Joined {formatDate(product.createdAt)}
                                    </p>
                                </div>
                            </div>

                            <Button className="w-full mb-2">Start Chat</Button>
                            <Button variant="outline" className="w-full">
                                Save for later
                            </Button>
                        </div>
                    </div>

                    {/* CENTER COLUMN */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-white p-5 rounded-lg border">
                            <h1 className="text-2xl font-semibold mb-2">
                                {product.title}
                            </h1>

                            <p className="text-2xl font-bold text-primary-600 mb-4">
                                {formatPrice(product.price)}
                            </p>

                            <div className="space-y-1 text-gray-700">
                                <p>✅ {formatCondition(product.condition)}</p>
                                <p>📍 {product.city || "Not specified"}</p>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="bg-white p-5 rounded-lg border">
                            <h2 className="font-semibold mb-2">Description</h2>
                            <p className="text-gray-700 whitespace-pre-wrap">
                                {product.description || "Not specified"}
                            </p>
                        </div>

                        {/* General Info */}
                        <div className="bg-white rounded-lg border">
                            <h2 className="p-4 font-semibold border-b">General</h2>
                            <div className="divide-y text-sm">
                                <div className="flex justify-between p-3">
                                    <span>Ad ID</span>
                                    <span>{product.id.slice(-8)}</span>
                                </div>
                                <div className="flex justify-between p-3">
                                    <span>Location</span>
                                    <span>{product.city}</span>
                                </div>
                                <div className="flex justify-between p-3">
                                    <span>Posted</span>
                                    <span>{formatDate(product.createdAt)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Specs */}
                        <div className="bg-white rounded-lg border">
                            <h2 className="p-4 font-semibold border-b">
                                Specifications
                            </h2>
                            <div className="divide-y text-sm">
                                <div className="flex justify-between p-3">
                                    <span>Category</span>
                                    <span>{product.category.name}</span>
                                </div>
                                <div className="flex justify-between p-3">
                                    <span>Condition</span>
                                    <span>{formatCondition(product.condition)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - RECOMMENDATIONS */}
                    <div className="lg:col-span-1 space-y-4">
                        <h2 className="font-semibold text-lg">Similar Products</h2>

                        {recommendations.length === 0 ? (
                            <div className="bg-white p-4 rounded border text-sm text-gray-500">
                                No recommendations
                            </div>
                        ) : (
                            recommendations.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white border rounded-lg p-2 hover:shadow cursor-pointer"
                                    onClick={() => (window.location.href = `/products/${item.id}`)}
                                >
                                    <div className="relative h-32 mb-2">
                                        <Image
                                            src={item.images[0]}
                                            alt=""
                                            fill
                                            className="object-cover rounded"
                                        />
                                    </div>
                                    <p className="text-sm font-medium line-clamp-2">
                                        {item.title}
                                    </p>
                                    <p className="text-primary-600 font-semibold text-sm">
                                        {formatPrice(item.price)}
                                    </p>
                                    <Badge className="mt-1 text-xs">
                                        {formatCondition(item.condition)}
                                    </Badge>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </Container>

            <Footer />
        </div>
    );
}