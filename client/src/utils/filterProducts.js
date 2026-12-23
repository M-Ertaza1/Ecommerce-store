function filterProducts(products, filters) {
  const search = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    const variant = product.variants[0];
    const price = variant?.discountPrice ?? variant?.price ?? 0;

    const matchesSearch = product.name.toLowerCase().includes(search);

    const matchesCategory =
      filters.category === "" ||
      product.category.trim().toLowerCase() === filters.category;

    const matchesMin =
      filters.minPrice === "" || price >= Number(filters.minPrice);

    const matchesMax =
      filters.maxPrice === "" || price <= Number(filters.maxPrice);

    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  });
}

export default filterProducts;