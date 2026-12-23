import { PRODUCTS } from "./products";

// Set VITE_API_URL to use the real backend. Without it, the store uses sample data.
const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export async function getProducts() {
  return API_URL ? request("/products") : PRODUCTS;
}

export async function createOrder(order) {
  if (API_URL) return request("/orders", { method: "POST", body: JSON.stringify(order) });
  return { id: `SAMPLE-${Math.floor(1000 + Math.random() * 9000)}` };
}
