import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import api from "@/lib/api";
import type { AuthResponse } from "@/types";

export function useAuth() {
    const { user, isAuthenticated, setUser, logout } = useAuthStore();
    const router = useRouter();

    // Fetch current user on mount if not already loaded
    useEffect(() => {
        if (!isAuthenticated) {
            checkAuth();
        }
    }, []);

    const checkAuth = async () => {
        try {
            const response = await api.get<AuthResponse>("/auth/me");
            setUser(response.data.data);
        } catch (error) {
            // User not authenticated, clear state
            logout();
        }
    };

    const requireAuth = () => {
        if (!isAuthenticated) {
            router.push("/auth/login");
            return false;
        }
        return true;
    };

    return {
        user,
        isAuthenticated,
        logout,
        requireAuth,
    };
}