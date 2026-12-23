import { useEffect, useRef, useState } from "react";
import { createOrder } from "../lib/api";
import { MAX_QUANTITY } from "../lib/cart";
import { formatPrice } from "../lib/catalog";
import { FINISHES } from "../lib/finishes";
import ToyArt from "./ToyArt";

function CartItem({ item, dispatch }) {
  const { key, product, finish, quantity } = item;
  const setQuantity = (next) => dispatch({ type: "setQuantity", key, quantity: next });
  const label = `${product.name} in ${FINISHES[finish].name}`;
  return (
    <li className="cart-item">
      <ToyArt toy={product.id} finish={finish} />
      <div>
        <p className="cart-name">{product.name}</p>
        <p className="cart-finish">{FINISHES[finish].name}</p>
        <div className="stepper">
          <button type="button" aria-label={`Remove one ${label}`} onClick={() => setQuantity(quantity - 1)}>
            −
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            aria-label={`Add one ${label}`}
            disabled={quantity >= MAX_QUANTITY}
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>
        </div>
      </div>
      <p className="price">{formatPrice(product.priceCents * quantity)}</p>
    </li>
  );
}

function CheckoutForm({ cart, onBack, onOrdered }) {
  const [state, setState] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    const customer = Object.fromEntries(new FormData(event.currentTarget));
    setState("sending");
    try {
      const order = await createOrder({
        customer,
        items: cart.items.map(({ productId, finish, quantity }) => ({ productId, finish, quantity })),
      });
      onOrdered(order.id);
    } catch {
      setState("error");
    }
  }

  return (
    <form className="checkout" onSubmit={submit}>
      <label>
        Full name
        <input className="field" name="name" autoComplete="name" required maxLength="100" />
      </label>
      <label>
        Email
        <input className="field" name="email" type="email" autoComplete="email" required maxLength="200" />
      </label>
      <label>
        Delivery address
        <textarea className="field" name="address" autoComplete="street-address" rows="3" required maxLength="400" />
      </label>
      {state === "error" && (
        <p className="form-error" role="alert">
          We couldn’t place your order. Your cart is saved, so please try again.
        </p>
      )}
      <button className="button button-red" disabled={state === "sending"}>
        {state === "sending" ? "Placing order…" : `Place order, ${formatPrice(cart.totalCents)}`}
      </button>
      <button type="button" className="text-button" onClick={onBack}>
        Back to cart
      </button>
    </form>
  );
}

export default function CartDrawer({ open, onClose, cart, dispatch }) {
  const dialog = useRef(null);
  const [view, setView] = useState("cart");
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);

  function handleClose() {
    setView("cart");
    setOrderId(null);
    onClose();
  }

  const titles = { cart: "Your cart", checkout: "Delivery details", done: "Order placed" };
  const isEmpty = cart.items.length === 0;

  return (
    <dialog
      ref={dialog}
      className="drawer"
      aria-labelledby="drawer-heading"
      onClose={handleClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="drawer-body">
        <div className="drawer-head">
          <h2 id="drawer-heading">{titles[view]}</h2>
          <button type="button" className="text-button" onClick={() => dialog.current.close()}>
            Close
          </button>
        </div>

        {view === "done" && (
          <div className="drawer-message">
            <p>
              Thank you. Your order number is <strong>{orderId}</strong>.
            </p>
            <button type="button" className="button button-steel" onClick={() => dialog.current.close()}>
              Keep shopping
            </button>
          </div>
        )}

        {view === "cart" && isEmpty && (
          <div className="drawer-message">
            <p>Nothing here yet. Add a toy and it will show up in your cart.</p>
          </div>
        )}

        {view === "cart" && !isEmpty && (
          <>
            <ul className="cart-list">
              {cart.items.map((item) => (
                <CartItem key={item.key} item={item} dispatch={dispatch} />
              ))}
            </ul>
            <div className="cart-foot">
              <p className="total">
                <span>Total</span>
                <span>{formatPrice(cart.totalCents)}</span>
              </p>
              <button type="button" className="button button-red" onClick={() => setView("checkout")}>
                Check out
              </button>
            </div>
          </>
        )}

        {view === "checkout" && (
          <CheckoutForm
            cart={cart}
            onBack={() => setView("cart")}
            onOrdered={(id) => {
              setOrderId(id);
              setView("done");
              dispatch({ type: "clear" });
            }}
          />
        )}
      </div>
    </dialog>
  );
}
