import { useEffect, useReducer } from "react";

const STORAGE_KEY = "toy-store-cart";
export const MAX_QUANTITY = 10;

const lineKey = (productId, finish) => `${productId}:${finish}`;

// The cart is a list of { key, productId, finish, quantity }.
export function cartReducer(lines, action) {
  switch (action.type) {
    case "add": {
      const key = lineKey(action.productId, action.finish);
      if (lines.some((line) => line.key === key)) {
        return lines.map((line) =>
          line.key === key ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line,
        );
      }
      return [...lines, { key, productId: action.productId, finish: action.finish, quantity: 1 }];
    }
    case "setQuantity":
      if (action.quantity < 1) return lines.filter((line) => line.key !== action.key);
      return lines.map((line) =>
        line.key === action.key ? { ...line, quantity: Math.min(action.quantity, MAX_QUANTITY) } : line,
      );
    case "clear":
      return [];
    default:
      return lines;
  }
}

export function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (l) => l && l.key === lineKey(l.productId, l.finish) && Number.isInteger(l.quantity) && l.quantity > 0 && l.quantity <= MAX_QUANTITY,
    );
  } catch {
    return [];
  }
}

export function cartSummary(lines, products) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const items = lines.filter((l) => byId.has(l.productId)).map((l) => ({ ...l, product: byId.get(l.productId) }));
  return {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    totalCents: items.reduce((sum, i) => sum + i.quantity * i.product.priceCents, 0),
  };
}

export function useCart() {
  const [lines, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be blocked. The cart still works until the page is closed.
    }
  }, [lines]);

  return [lines, dispatch];
}
