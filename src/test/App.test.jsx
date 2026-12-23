import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import App from "../App";
import * as api from "../lib/api";
import { PRODUCTS } from "../lib/products";

vi.mock("../lib/api");

beforeEach(() => {
  api.getProducts.mockResolvedValue(PRODUCTS);
  api.createOrder.mockReset().mockResolvedValue({ id: "ORDER-1" });
});

async function openStore() {
  const user = userEvent.setup();
  render(<App />);
  await screen.findByRole("heading", { name: "All toys" });
  return user;
}

const card = (name) => screen.getByRole("heading", { level: 3, name }).closest("li");

it("shows every toy", async () => {
  await openStore();
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(PRODUCTS.length);
});

it("filters by category, and recovers from an empty search", async () => {
  const user = await openStore();
  await user.click(screen.getByRole("button", { name: "Space" }));
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
  await user.type(screen.getByRole("searchbox"), "zzz");
  await user.click(screen.getByRole("button", { name: "Show all toys" }));
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(PRODUCTS.length);
});

it("orders a toy in the chosen finish", async () => {
  const user = await openStore();
  const rocket = card("Moon Rocket");
  await user.click(within(rocket).getByRole("radio", { name: "Emerald" }));
  await user.click(within(rocket).getByRole("button", { name: "Add Moon Rocket to cart" }));
  await user.click(screen.getByRole("button", { name: /^Cart/ }));

  const cart = screen.getByRole("dialog");
  expect(within(cart).getByText("Emerald")).toBeInTheDocument();
  await user.click(within(cart).getByRole("button", { name: "Check out" }));
  await user.type(within(cart).getByLabelText("Full name"), "Test Buyer");
  await user.type(within(cart).getByLabelText("Email"), "buyer@example.com");
  await user.type(within(cart).getByLabelText("Delivery address"), "1 Test Street");
  await user.click(within(cart).getByRole("button", { name: /Place order/ }));

  expect(await within(cart).findByText("ORDER-1")).toBeInTheDocument();
  expect(api.createOrder).toHaveBeenCalledWith({
    customer: { name: "Test Buyer", email: "buyer@example.com", address: "1 Test Street" },
    items: [{ productId: "rocket", finish: "emerald", quantity: 1 }],
  });
  expect(screen.getByLabelText("0 items")).toBeInTheDocument();
});

it("keeps the cart when an order fails", async () => {
  api.createOrder.mockRejectedValue(new Error("down"));
  const user = await openStore();
  await user.click(within(card("Heavy Yo-yo")).getByRole("button", { name: /Add Heavy/ }));
  await user.click(screen.getByRole("button", { name: /^Cart/ }));
  const cart = screen.getByRole("dialog");
  await user.click(within(cart).getByRole("button", { name: "Check out" }));
  await user.type(within(cart).getByLabelText("Full name"), "A");
  await user.type(within(cart).getByLabelText("Email"), "a@example.com");
  await user.type(within(cart).getByLabelText("Delivery address"), "B");
  await user.click(within(cart).getByRole("button", { name: /Place order/ }));
  expect(await within(cart).findByRole("alert")).toBeInTheDocument();
  expect(screen.getByLabelText("1 items")).toBeInTheDocument();
});

it("lets the customer retry when toys fail to load", async () => {
  api.getProducts.mockRejectedValueOnce(new Error("down"));
  const user = userEvent.setup();
  render(<App />);
  await user.click(await screen.findByRole("button", { name: "Try again" }));
  expect(await screen.findByRole("heading", { name: "All toys" })).toBeInTheDocument();
});
