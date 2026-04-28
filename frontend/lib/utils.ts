import { type ClassValue, clsx } from "clsx";
import { format } from "date-fns";

// Merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

// Format currency (Nepali Rupees)
export function formatPrice(price: number): string {
    return new Intl.NumberFormat("en-NP", {
        style: "currency",
        currency: "NPR",
        minimumFractionDigits: 0,
    }).format(price);
}

// Format date
export function formatDate(date: string | Date): string {
    return format(new Date(date), "MMM d, yyyy");
}

// Format condition for display
export function formatCondition(condition: string): string {
    return condition
        .split("_")
        .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
        .join(" ");
}

// Get initials from name
export function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

// Truncate text
export function truncate(text: string, length: number): string {
    if (text.length <= length) return text;
    return text.slice(0, length) + "...";
}