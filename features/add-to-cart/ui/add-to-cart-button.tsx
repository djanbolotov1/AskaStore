"use client";

import { Product } from "@/shared/types/product";
import { useCartStore } from "@/entities/cart/model/cart.store";

export function AddToCartButton({ product }: { product: Product }) {
  const add = useCartStore((state) => state.add);

  return (
    <button
      onClick={() => add(product)}
      className="bg-black text-white px-4 py-2 rounded mt-2"
    >
      Add to cart
    </button>
  );
}
