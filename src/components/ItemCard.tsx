import { useState } from "react";
import type { GroceryItem } from "../lib/items";

export function ItemCard({
  item,
  inCartQty,
  onAdd,
  onTooltip,
}: {
  item: GroceryItem;
  inCartQty: number;
  onAdd: () => void;
  onTooltip: (next: { open: boolean; text: string; x: number; y: number }) => void;
}) {
  const [pulse, setPulse] = useState(0);
  const inCart = inCartQty > 0;
  const tipFullText = inCart ? "Remove from cart" : `${item.name} — add to cart`;

  function addNow() {
    onAdd();
    setPulse((p) => p + 1);
    window.setTimeout(() => setPulse(0), 250);
  }

  return (
    <div className="item">
      <button
        className={`thumbButton ${pulse ? "thumbPulse" : ""}`}
        type="button"
        onClick={(e) => {
          addNow();
          // Immediately flip tooltip text after click (toggle behavior).
          const nextInCart = !inCart;
          onTooltip({
            open: true,
            text: nextInCart ? "Remove from cart" : item.name,
            x: e.clientX,
            y: e.clientY,
          });
        }}
        aria-label={`${inCart ? "Remove" : "Add"} ${item.name} ${inCart ? "from" : "to"} cart`}
        onMouseEnter={(e) => {
          onTooltip({
            open: true,
            text: tipFullText,
            x: e.clientX,
            y: e.clientY,
          });
        }}
        onMouseMove={(e) => {
          onTooltip({
            open: true,
            text: tipFullText,
            x: e.clientX,
            y: e.clientY,
          });
        }}
        onMouseLeave={() => onTooltip({ open: false, text: "", x: 0, y: 0 })}
      >
        <img className="thumb" src={item.imageUrl} alt={item.name} loading="lazy" />
      </button>
    </div>
  );
}
