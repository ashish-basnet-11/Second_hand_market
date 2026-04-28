"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import dynamic from "next/dynamic";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { UploadCloud, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useAuthStore } from "@/lib/store";
import { createProductSchema, type CreateProductInput } from "@/lib/validation";
import api from "@/lib/api";
import type { Category } from "@/types";

const MapPicker = dynamic(() => import("@/components/map/MapPicker").then(mod => mod.MapPicker), {
    ssr: false,
    loading: () => <div className="w-full h-[400px] bg-gray-100 rounded-lg animate-pulse" />
});

export default function CreateProductPage() {
    const router = useRouter();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const [isMounted, setIsMounted] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    // Cloudinary upload states
    const [uploadedImages, setUploadedImages] = useState<string[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<CreateProductInput>({
        resolver: zodResolver(createProductSchema),
        defaultValues: {
            images: [],
        }
    });

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;
        if (!isAuthenticated) {
            router.push("/auth/login");
            return;
        }
        fetchCategories();
    }, [isAuthenticated, isMounted, router]);

    const fetchCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data.data || []);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        }
    };

    const handleLocationSelect = (lat: number, lng: number) => {
        setLocation({ lat, lng });
        setValue("lat", lat);
        setValue("lng", lng);
    };

    /**
     * Handles the logic for uploading files to Cloudinary
     */
    const processFiles = async (files: File[]) => {
        if (!files || files.length === 0) return;

        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        if (!cloudName) {
            alert("Cloudinary cloud name is missing in .env.local");
            return;
        }

        setIsUploading(true);
        const newImages = [...uploadedImages];

        try {
            for (const file of files) {
                // 1. Get signature from backend
                const { data: signData } = await api.get("/cloudinary/sign");
                const { signature, timestamp, apiKey } = signData.data;

                // 2. Prepare FormData
                const formData = new FormData();
                formData.append("file", file);
                formData.append("api_key", apiKey);
                formData.append("timestamp", timestamp);
                formData.append("signature", signature);
                formData.append("folder", "products"); // Must match backend config

                // 3. Upload directly to Cloudinary
                const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
                    method: "POST",
                    body: formData,
                });

                const data = await res.json();

                if (data.secure_url) {
                    newImages.push(data.secure_url);
                } else {
                    throw new Error(data.error?.message || "Upload failed");
                }
            }

            setUploadedImages(newImages);
            setValue("images", newImages, { shouldValidate: true });
        } catch (err: any) {
            console.error("Error uploading images:", err);
            alert(err.message || "Failed to upload images");
        } finally {
            setIsUploading(false);
        }
    };

    const removeImage = (index: number) => {
        const newImages = uploadedImages.filter((_, i) => i !== index);
        setUploadedImages(newImages);
        setValue("images", newImages, { shouldValidate: true });
    };

    // Drag and Drop Handlers
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        processFiles(files);
    };

    const onSubmit = async (data: CreateProductInput) => {
        setError("");
        setIsLoading(true);

        try {
            if (location) {
                data.lat = location.lat;
                data.lng = location.lng;
            }

            const response = await api.post("/products", data);
            router.push(`/products/${response.data.data.id}`);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to create product");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isMounted || !isAuthenticated) return null;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <Container className="py-8 flex-1">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8">List an Item</h1>

                    <Card variant="bordered" className="p-8">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                                    {error}
                                </div>
                            )}

                            <Input
                                label="Title"
                                placeholder="e.g., iPhone 13 Pro Max"
                                error={errors.title?.message}
                                {...register("title")}
                            />

                            <Textarea
                                label="Description"
                                placeholder="Describe your item in detail..."
                                error={errors.description?.message}
                                {...register("description")}
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Price (NPR)"
                                    type="number"
                                    placeholder="15000"
                                    error={errors.price?.message}
                                    {...register("price", { valueAsNumber: true })}
                                />

                                <Select
                                    label="Condition"
                                    error={errors.condition?.message}
                                    options={[
                                        { value: "", label: "Select condition" },
                                        { value: "NEW", label: "New" },
                                        { value: "LIKE_NEW", label: "Like New" },
                                        { value: "GOOD", label: "Good" },
                                        { value: "FAIR", label: "Fair" },
                                        { value: "POOR", label: "Poor" },
                                    ]}
                                    {...register("condition")}
                                />
                            </div>

                            <Select
                                label="Category"
                                error={errors.categoryId?.message}
                                options={[
                                    { value: "", label: "Select category" },
                                    ...categories.map((cat) => ({ value: cat.id, label: cat.name })),
                                ]}
                                {...register("categoryId")}
                            />

                            {/* Image Upload Section */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">
                                    Product Images
                                </label>

                                <div className="space-y-4">
                                    <div
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 flex flex-col items-center justify-center cursor-pointer
                                        ${isDragging ? "border-primary-500 bg-primary-50" : "border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-gray-400"}`}
                                    >
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={(e) => processFiles(Array.from(e.target.files || []))}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            disabled={isUploading}
                                        />

                                        <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                                            <UploadCloud className={`w-8 h-8 ${isUploading ? "animate-bounce text-primary-500" : "text-gray-500"}`} />
                                        </div>

                                        <div className="text-center">
                                            <p className="text-sm font-medium text-gray-700">
                                                {isUploading ? "Uploading photos..." : "Click to upload or drag and drop"}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">PNG, JPG, WebP up to 10MB</p>
                                        </div>
                                    </div>

                                    {/* Image Preview Grid */}
                                    {uploadedImages.length > 0 && (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                            {uploadedImages.map((url, index) => (
                                                <div key={index} className="group relative aspect-square rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                                                    <img src={url} alt="Product" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(index)}
                                                            className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                    {index === 0 && (
                                                        <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-0.5 rounded shadow-sm text-gray-700">
                                                            MAIN
                                                        </span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {errors.images?.message && (
                                        <p className="text-sm text-red-500">{errors.images.message as string}</p>
                                    )}
                                </div>
                            </div>

                            <Input
                                label="City (Optional)"
                                placeholder="Kathmandu"
                                error={errors.city?.message}
                                {...register("city")}
                            />

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Location (Optional)
                                </label>
                                <p className="text-sm text-gray-600 mb-3">Click on the map to set your item's location</p>
                                <MapPicker onLocationSelect={handleLocationSelect} />
                                {location && (
                                    <p className="text-sm text-green-600 mt-2">
                                        ✓ Location selected: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                                    </p>
                                )}
                            </div>

                            <div className="flex gap-4 pt-4">
                                <Button type="submit" className="flex-1" isLoading={isLoading} disabled={isUploading}>
                                    List Product
                                </Button>
                                <Button type="button" variant="outline" onClick={() => router.back()}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </Container>

            <Footer />
        </div>
    );
}