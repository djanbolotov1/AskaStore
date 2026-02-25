import { Suspense } from "react";

import { getProductById } from "@/shared/api/products";
import { ProductDetail } from "@/widgets/product/ui/product-detail";

import { ProductSkeleton } from "@/widgets/product/ui/product-skeleton";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById((await params).id);

  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail product={product} />
    </Suspense>
  );
}
