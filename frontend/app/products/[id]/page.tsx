"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { MapView } from "@/components/map/MapView";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { LoadingPage } from "@/components/ui/Spinner";
import { MapPin } from "lucide-react"; // Added for the icon
import { formatPrice, formatCondition, formatDate, getInitials } from "@/lib/utils";
import api from "@/lib/api";
import type { Product } from "@/types";

export default function ProductDetailPage() {
    const params = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        if (params.id) {
            fetchProduct(params.id as string);
        }
    }, [params.id]);

    const openDirections = (lat: number, lng: number, title: string) => {
        const encodedTitle = encodeURIComponent(title);

        // Fix: Changed '0{lat}' to just '${lat}'
        const googleUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&q=${encodedTitle}`;
        const appleUrl = `maps://maps.apple.com/?daddr=${lat},${lng}&q=${encodedTitle}`;

        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        window.open(isIOS ? appleUrl : googleUrl, "_blank");
    };

    const fetchProduct = async (id: string) => {
        try {
            const response = await api.get<{ success: boolean; data: Product }>(`/products/${id}`);
            setProduct(response.data.data);
        } catch (error) {
            console.error("Failed to fetch product:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingPage />;
    if (!product) return <div className="text-center py-20">Product not found</div>;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <Container className="py-8 flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Images */}
                    <div>
                        <div className="relative h-96 bg-gray-100 rounded-2xl overflow-hidden mb-4 border shadow-sm">
                            {product.images[selectedImage] ? (
                                <Image
                                    src={product.images[selectedImage]}
                                    alt={product.title}
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <span className="text-gray-400">No image available</span>
                                </div>
                            )}
                        </div>
                        {product.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-3">
                                {product.images.map((image, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`relative h-20 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? "border-primary-600 ring-2 ring-primary-100" : "border-gray-100"
                                            }`}
                                    >
                                        <Image src={image} alt={`${product.title} thumb ${idx + 1}`} fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Details */}
                    <div>
                        <div className="mb-4">
                            <Badge className="bg-primary-50 text-primary-700 border-primary-200">
                                {product.category.name}
                            </Badge>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
                        <div className="flex items-center gap-4 mb-6">
                            <p className="text-4xl font-bold text-primary-600">{formatPrice(product.price)}</p>
                            <Badge>{formatCondition(product.condition)}</Badge>
                        </div>

                        <div className="border-t border-b py-6 mb-6">
                            <h2 className="text-lg font-semibold mb-2">Description</h2>
                            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{product.description}</p>
                        </div>

                        {/* Seller Info */}
                        <div className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-100">
                            <h2 className="text-lg font-semibold mb-4">Seller Information</h2>
                            <div className="flex items-center gap-4 mb-6">
                                {product.seller.avatar ? (
                                    <Image
                                        src={product.seller.avatar}
                                        alt={product.seller.name}
                                        width={56}
                                        height={56}
                                        className="rounded-full shadow-sm"
                                    />
                                ) : (
                                    <div className="w-14 h-14 rounded-full bg-primary-600 flex items-center justify-center text-white text-xl font-bold shadow-sm">
                                        {getInitials(product.seller.name)}
                                    </div>
                                )}
                                <div>
                                    <p className="font-bold text-gray-900 text-lg">{product.seller.name}</p>
                                    <p className="text-sm text-gray-500">Joined {formatDate(product.seller.createdAt || product.createdAt)}</p>
                                </div>
                            </div>
                            <Button className="w-full h-12 text-lg font-semibold">Contact Seller</Button>
                        </div>

                        {/* Location & Navigation */}
                        {product.lat && product.lng && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold">Location</h2>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => openDirections(product.lat!, product.lng!, product.title)}
                                        className="flex items-center gap-2 text-primary-600 border-primary-200 hover:bg-primary-50"
                                    >
                                        <MapPin className="w-4 h-4" />
                                        Get Directions
                                    </Button>
                                </div>
                                {product.city && (
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <MapPin className="w-4 h-4 text-gray-400" />
                                        <span>{product.city}</span>
                                    </div>
                                )}
                                <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                                    <MapView lat={product.lat} lng={product.lng} title={product.title} />
                                </div>
                            </div>
                        )}

                        <p className="text-sm text-gray-400 mt-8 italic text-right">
                            Listing ID: {product.id.slice(-8).toUpperCase()} • Listed on {formatDate(product.createdAt)}
                        </p>
                    </div>
                </div>
            </Container>

            <Footer />
        </div>
    );
}