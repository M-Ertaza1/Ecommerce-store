import "./ProductFilter.css";

function ProductFilter({ products, filters, onChange }) {
  const categories = [
    ...new Set(products.map((product) => product.category.trim().toLowerCase())),
  ];

  const handleChange = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    onChange({ search: "", category: "", minPrice: "", maxPrice: "" });
  };

  return (
    <div className="product-filter">
      <input
        type="text"
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Search by name..."
      />

      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <input
        type="number"
        name="minPrice"
        min="0"
        value={filters.minPrice}
        onChange={handleChange}
        placeholder="Min price"
      />

      <input
        type="number"
        name="maxPrice"
        min="0"
        value={filters.maxPrice}
        onChange={handleChange}
        placeholder="Max price"
      />

      <button type="button" onClick={handleClear}>
        Clear
      </button>
    </div>
  );
}

export default ProductFilter;