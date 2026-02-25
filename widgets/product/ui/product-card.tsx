"use client";

import Link from "next/link";
import { AddToCartButton } from "@/features/add-to-cart/ui/add-to-cart-button";
import { Product } from "@/shared/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div>
      <Link
        href={`/products/${product.id}`}
        className="block border p-4 rounded-xl hover:shadow-lg transition bg-white"
      >
        <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>

        <h2 className="font-medium">{product.title}</h2>
        <p className="text-sm text-gray-600">${product.price}</p>
        <p className="text-sm">Rating: {product.rating}</p>
      </Link>

      <AddToCartButton product={product} />
    </div>
  );
}
