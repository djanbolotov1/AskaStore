"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useProductsFilters } from "@/features/filters/hooks/useProductFilters";
import { useProductsQuery } from "@/features/products/hooks/useProductsQuery";
import { getCategories } from "@/shared/api/categories";
import { Category } from "@/shared/types/category";
import { ProductsList } from "@/widgets/product-list/ui/products-list";
import { ProductsListSkeleton } from "@/widgets/product-list/ui/products-list-skeleton";
import { Pagination } from "@/widgets/pagination/ui/pagination";
import { FiltersControls } from "@/widgets/filters/ui/FilterControls";

export default function ProductsPage() {
  const { category, sort, page, searchInput, setSearchInput, updateQuery } =
    useProductsFilters("");

  const limit = 8;
  const { sortBy, order } = useMemo(() => {
    if (!sort) return {};
    const [field, direction] = sort.split("-");
    return { sortBy: field, order: direction as "asc" | "desc" };
  }, [sort]);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const {
    data: productsData,
    isLoading,
    error,
  } = useProductsQuery({
    category,
    sortBy,
    order,
    page,
    search: searchInput,
    limit,
  });

  return (
    <div className="p-6 space-y-6">
      <FiltersControls
        category={category}
        categories={categories}
        sort={sort}
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        updateQuery={updateQuery}
      />

      {isLoading ? (
        <ProductsListSkeleton />
      ) : error ? (
        <div className="p-6">Error loading products</div>
      ) : (
        <ProductsList products={productsData.products} />
      )}

      {productsData && (
        <Pagination
          currentPage={page}
          totalPages={Math.ceil(productsData.total / limit)}
          onPageChange={(newPage) => updateQuery("page", String(newPage))}
        />
      )}
    </div>
  );
}
