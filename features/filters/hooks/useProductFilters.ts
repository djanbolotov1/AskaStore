"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

function useDebouncedValue<T>(value: T, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

export function useProductsFilters(initialSearch = "") {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") || initialSearch,
  );
  const debouncedSearch = useDebouncedValue(searchInput, 500);

  const category = searchParams.get("category") || undefined;
  const sort = searchParams.get("sort") || undefined;
  const page = Number(searchParams.get("page") || 1);

  const updateQuery = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) params.set(key, value);
    else params.delete(key);

    if (key === "category" || key === "sort" || key === "search") {
      params.set("page", "1");
    }

    router.push(`/products?${params.toString()}`);
  };

  useEffect(() => {
    updateQuery("search", debouncedSearch);
  }, [debouncedSearch]);

  return { category, sort, page, searchInput, setSearchInput, updateQuery };
}
