"use client";

import { Product } from "@/shared/types/product";
import { ProductCard } from "@/widgets/product/ui/product-card";

interface ProductListProps {
  products: Product[];
}

export function ProductsList({ products }: ProductListProps) {
  if (!products.length)
    return <div>Select another category or type something else pls</div>;
  return (
    <div className="grid grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
