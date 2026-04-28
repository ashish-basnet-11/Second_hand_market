import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true, // Send httpOnly cookies with every request
    headers: {
        "Content-Type": "application/json",
    },
});

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - redirect to login
            if (typeof window !== "undefined" && !window.location.pathname.includes("/auth")) {
                window.location.href = "/auth/login";
            }
        }
        return Promise.reject(error);
    }
);

export default api;