import { memo, useState } from "react";
import { formatPrice } from "../lib/catalog";
import FinishPicker from "./FinishPicker";
import ToyArt from "./ToyArt";

function ProductCard({ product, onAdd }) {
  const [finish, setFinish] = useState(product.finish);
  return (
    <li className="well">
      <ToyArt toy={product.id} finish={finish} />
      <div className="well-title">
        <h3>{product.name}</h3>
        <p className="price">{formatPrice(product.priceCents)}</p>
      </div>
      <p className="blurb">{product.blurb}</p>
      <FinishPicker label={`Finish for ${product.name}`} value={finish} onChange={setFinish} />
      <button
        type="button"
        className="button button-steel"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => onAdd(product, finish)}
      >
        Add to cart
      </button>
    </li>
  );
}

export default memo(ProductCard);
