const SORTERS = {
  featured: () => 0,
  "price-low": (a, b) => a.priceCents - b.priceCents,
  "price-high": (a, b) => b.priceCents - a.priceCents,
  name: (a, b) => a.name.localeCompare(b.name),
};

export function filterProducts(products, { category = "All", query = "", sort = "featured" } = {}) {
  const words = query.trim().toLowerCase();
  return products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => !words || `${p.name} ${p.category} ${p.blurb}`.toLowerCase().includes(words))
    .sort(SORTERS[sort] ?? SORTERS.featured);
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Prices are whole cents, so adding them up never causes rounding errors.
export function formatPrice(cents) {
  return money.format(cents / 100);
}
