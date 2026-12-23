import { useCallback, useEffect, useMemo, useState } from "react";
import CartDrawer from "./components/CartDrawer";
import ProductCard from "./components/ProductCard";
import Showcase from "./components/Showcase";
import Toolbar from "./components/Toolbar";
import { getProducts } from "./lib/api";
import { cartSummary, useCart } from "./lib/cart";
import { filterProducts } from "./lib/catalog";
import { FINISHES } from "./lib/finishes";

const NO_FILTERS = { category: "All", query: "", sort: "featured" };

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [filters, setFilters] = useState(NO_FILTERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [lines, dispatch] = useCart();

  const load = useCallback(() => {
    getProducts()
      .then((items) => {
        setProducts(items);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  useEffect(load, [load]);

  const visible = useMemo(() => filterProducts(products, filters), [products, filters]);
  const cart = useMemo(() => cartSummary(lines, products), [lines, products]);

  const addToCart = useCallback(
    (product, finish) => {
      dispatch({ type: "add", productId: product.id, finish });
      setAnnouncement(`${product.name} in ${FINISHES[finish].name} added to cart`);
    },
    [dispatch],
  );

  return (
    <>
      <header className="masthead">
        <a className="badge" href="/">
          Brightwork
        </a>
        <button type="button" className="button button-steel" onClick={() => setCartOpen(true)}>
          Cart
          <span className="count" aria-label={`${cart.count} items`}>
            {cart.count}
          </span>
        </button>
      </header>

      <main>
        {status === "loading" && <p className="notice">Loading toys…</p>}

        {status === "error" && (
          <div className="notice">
            <p>We couldn’t load the toys. Check your connection and try again.</p>
            <button
              type="button"
              className="button button-red"
              onClick={() => {
                setStatus("loading");
                load();
              }}
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && (
          <>
            {products.length > 0 && <Showcase product={products[0]} onAdd={addToCart} />}
            <section aria-labelledby="toys-heading">
              <div className="section-head">
                <h2 id="toys-heading">All toys</h2>
                <Toolbar filters={filters} onChange={setFilters} />
              </div>
              {visible.length > 0 ? (
                <ul className="tray">
                  {visible.map((product) => (
                    <ProductCard key={product.id} product={product} onAdd={addToCart} />
                  ))}
                </ul>
              ) : (
                <div className="notice">
                  <p>No toys match your search.</p>
                  <button type="button" className="button button-steel" onClick={() => setFilters(NO_FILTERS)}>
                    Show all toys
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} dispatch={dispatch} />

      <p className="visually-hidden" role="status">
        {announcement}
      </p>
    </>
  );
}
