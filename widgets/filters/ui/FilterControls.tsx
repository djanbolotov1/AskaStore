import { Category } from "@/shared/types/category";

interface FiltersControlsProps {
  category?: string;
  categories?: Category[];
  sort?: string;
  searchInput: string;
  setSearchInput: (value: string) => void;
  updateQuery: (key: string, value: string) => void;
}

export function FiltersControls({
  category,
  categories,
  sort,
  searchInput,
  setSearchInput,
  updateQuery,
}: FiltersControlsProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <input
        type="text"
        placeholder="Search products..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="border p-2 rounded w-64"
      />

      <select
        value={category || ""}
        onChange={(e) => updateQuery("category", e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All categories</option>
        {categories?.map((cat) => (
          <option key={cat.slug} value={cat.slug}>
            {cat.name}
          </option>
        ))}
      </select>

      <select
        value={sort || ""}
        onChange={(e) => updateQuery("sort", e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">Sort</option>
        <option value="price-asc">Price Asc</option>
        <option value="price-desc">Price Desc</option>
        <option value="rating-desc">Rating</option>
      </select>
    </div>
  );
}
