import { CATEGORIES } from "../lib/products";

export default function Toolbar({ filters, onChange }) {
  const set = (change) => onChange({ ...filters, ...change });
  return (
    <div className="toolbar">
      <div className="switches" role="group" aria-label="Category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filters.category === category}
            onClick={() => set({ category })}
          >
            {category}
          </button>
        ))}
      </div>
      <input
        className="field"
        type="search"
        aria-label="Search toys"
        placeholder="Search toys"
        value={filters.query}
        onChange={(event) => set({ query: event.target.value })}
      />
      <select className="field" aria-label="Sort by" value={filters.sort} onChange={(event) => set({ sort: event.target.value })}>
        <option value="featured">Featured</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
        <option value="name">Name</option>
      </select>
    </div>
  );
}
