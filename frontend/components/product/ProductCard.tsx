import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice, formatCondition, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const conditionColors: Record<string, "success" | "info" | "warning" | "default"> = {
    NEW: "success",
    LIKE_NEW: "info",
    GOOD: "info",
    FAIR: "warning",
    POOR: "default",
  };

  return (
    <Link href={`/products/${product.id}`}>
      <Card
        variant="bordered"
        className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group h-full"
      >
        {/* Image */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge variant={conditionColors[product.condition] || "default"}>
              {formatCondition(product.condition)}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1 mb-1">
            {product.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2 mb-3 min-h-[40px]">
            {product.description}
          </p>

          {/* Price & Location */}
          <div className="flex items-center justify-between mb-3">
            <p className="text-xl font-bold text-primary-600">
              {formatPrice(product.price)}
            </p>
            {product.city && (
              <div className="flex items-center text-sm text-gray-500">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {product.city}
              </div>
            )}
          </div>

          {/* Category & Date */}
          <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t">
            <span className="font-medium text-primary-600">
              {product.category.name}
            </span>
            <span>{formatDate(product.createdAt)}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
