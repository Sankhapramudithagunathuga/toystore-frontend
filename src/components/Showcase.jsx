import { useRef, useState } from "react";
import { formatPrice } from "../lib/catalog";
import FinishPicker from "./FinishPicker";
import ToyArt from "./ToyArt";

export default function Showcase({ product, onAdd }) {
  const [finish, setFinish] = useState(product.finish);
  const disc = useRef(null);

  // Turning the disc's reflection directly on the element avoids re-rendering React on every move.
  function followLight(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - box.left) / box.width - 0.5;
    disc.current?.style.setProperty("--turn", `${position * 70}deg`);
  }

  return (
    <section className="showcase" onPointerMove={followLight} aria-labelledby="showcase-heading">
      <div className="showcase-copy">
        <h1 id="showcase-heading">Metal toys, polished in your colour.</h1>
        <p>Pick a finish and watch the {product.name} change. Every toy in the store comes in all six.</p>
        <FinishPicker label={`Finish for the featured ${product.name}`} value={finish} onChange={setFinish} />
        <button type="button" className="button button-red" onClick={() => onAdd(product, finish)}>
          Add {product.name}, {formatPrice(product.priceCents)}
        </button>
      </div>
      <div className="stage">
        <div className="disc" ref={disc} />
        <ToyArt toy={product.id} finish={finish} />
      </div>
    </section>
  );
}
