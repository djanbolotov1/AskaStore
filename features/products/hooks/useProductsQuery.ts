import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/shared/api/products";

interface ProductsQueryParams {
  category?: string;
  sortBy?: string;
  order?: "asc" | "desc";
  page: number;
  search?: string;
  limit?: number;
}

export function useProductsQuery({
  category,
  sortBy,
  order,
  page,
  search,
  limit = 8,
}: ProductsQueryParams) {
  const skip = (page - 1) * limit;

  return useQuery({
    queryKey: ["products", { category, sortBy, order, page, search }],
    queryFn: () =>
      getProducts({ category, sortBy, order, limit, skip, search }),
  });
}
