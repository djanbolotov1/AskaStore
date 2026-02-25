const BASE_URL = "https://dummyjson.com";

interface GetProductsParams {
  limit?: number;
  skip?: number;
  category?: string;
  sortBy?: string;
  order?: "asc" | "desc";
  search?: string;
}

export const getProducts = async ({
  limit = 12,
  skip = 0,
  category,
  sortBy,
  order,
  search,
}: GetProductsParams) => {
  const params = new URLSearchParams();

  params.append("limit", String(limit));
  params.append("skip", String(skip));

  if (sortBy) params.append("sortBy", sortBy);
  if (order) params.append("order", order);

  let url = `${BASE_URL}/products`;

  if (search) {
    url = `${BASE_URL}/products/search`;
    params.append("q", search);
  } else if (category) {
    url = `${BASE_URL}/products/category/${category}`;
  }

  const res = await fetch(`${url}?${params.toString()}`);

  if (!res.ok) throw new Error("Failed to fetch products");

  return res.json();
};

export const getProductById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
};
