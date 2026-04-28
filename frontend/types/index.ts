export type Condition = "NEW" | "LIKE_NEW" | "GOOD" | "FAIR" | "POOR";

export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    createdAt: string;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    icon?: string;
}

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    condition: Condition;
    images: string[];
    lat?: number;
    lng?: number;
    city?: string;
    isActive: boolean;
    createdAt: string;
    seller: {
        id: string;
        name: string;
        avatar?: string;
        phone?: string;
    };
    category: {
        id: string;
        name: string;
        slug: string;
    };
}

export interface ProductsResponse {
    success: boolean;
    products: Product[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface AuthResponse {
    success: boolean;
    data: User;
}

export interface ApiError {
    success: false;
    message: string;
    errors?: Record<string, string[]>;
}