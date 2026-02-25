"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { AddToCartButton } from "@/features/add-to-cart/ui/add-to-cart-button";
import { Product } from "@/shared/types/product";

export function ProductDetail({ product }: { product: Product }) {
  const images = product.images || [product.thumbnail];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="p-6 flex gap-6 flex-col md:flex-row">
      <div className="w-full md:w-1/3 relative">
        <div className="relative aspect-square overflow-hidden rounded-xl border bg-white">
          <Image
            src={images[currentIndex]}
            alt={product.title}
            fill
            className="object-cover transition-all duration-500"
          />
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 mt-2 justify-center md:justify-start">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`relative w-16 h-16 rounded border cursor-pointer overflow-hidden ${
                  idx === currentIndex ? "border-blue-500" : "border-gray-300"
                }`}
                onClick={() => setCurrentIndex(idx)}
              >
                <Image
                  src={img}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 space-y-4">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-xl text-gray-700">${product.price}</p>
        <p>Rating: {product.rating}</p>
        <p>{product.description}</p>

        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
