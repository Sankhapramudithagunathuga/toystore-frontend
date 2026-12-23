import { describe, expect, it } from "vitest";
import { MAX_QUANTITY, cartReducer, cartSummary, loadCart } from "../lib/cart";
import { filterProducts, formatPrice } from "../lib/catalog";
import { PRODUCTS } from "../lib/products";

const add = (productId, finish) => ({ type: "add", productId, finish });

describe("cart", () => {
  it("combines the same toy and finish into one line", () => {
    const lines = [add("robot", "red"), add("robot", "red")].reduce(cartReducer, []);
    expect(lines).toEqual([{ key: "robot:red", productId: "robot", finish: "red", quantity: 2 }]);
  });

  it("keeps different finishes on separate lines", () => {
    expect([add("robot", "red"), add("robot", "brass")].reduce(cartReducer, [])).toHaveLength(2);
  });

  it("never goes above the maximum quantity", () => {
    let lines = cartReducer([], add("robot", "red"));
    lines = cartReducer(lines, { type: "setQuantity", key: "robot:red", quantity: 99 });
    lines = cartReducer(lines, add("robot", "red"));
    expect(lines[0].quantity).toBe(MAX_QUANTITY);
  });

  it("removes a line when its quantity reaches zero", () => {
    const lines = cartReducer([], add("robot", "red"));
    expect(cartReducer(lines, { type: "setQuantity", key: "robot:red", quantity: 0 })).toEqual([]);
  });

  it("adds up the total and skips toys that no longer exist", () => {
    const lines = [add("robot", "red"), add("robot", "red"), add("yoyo", "red"), add("gone", "red")].reduce(cartReducer, []);
    const summary = cartSummary(lines, PRODUCTS);
    expect(summary.count).toBe(3);
    expect(summary.totalCents).toBe(3400 * 2 + 1600);
  });

  it.each(["not json", "{}", '[null,{"key":"x"}]'])("ignores damaged saved data: %s", (saved) => {
    localStorage.setItem("toy-store-cart", saved);
    expect(loadCart()).toEqual([]);
  });
});

describe("catalogue", () => {
  it("filters by category and search text together", () => {
    const result = filterProducts(PRODUCTS, { category: "Space", query: "ROCKET" });
    expect(result.map((p) => p.id)).toEqual(["rocket"]);
  });

  it("sorts by price without changing the original list", () => {
    const before = PRODUCTS.map((p) => p.id);
    const prices = filterProducts(PRODUCTS, { sort: "price-low" }).map((p) => p.priceCents);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(PRODUCTS.map((p) => p.id)).toEqual(before);
  });

  it("formats cents as dollars", () => {
    expect(formatPrice(3405)).toBe("$34.05");
  });
});
