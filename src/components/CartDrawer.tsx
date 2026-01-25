import type { CartState } from "../lib/cart";
import { getCartCount } from "../lib/cart";
import type { GroceryItem } from "../lib/items";

export function CartDrawer({
  open,
  cart,
  itemsById,
  onClose,
  onRemove,
  onClear,
}: {
  open: boolean;
  cart: CartState;
  itemsById: Map<string, GroceryItem>;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const entries = Object.entries(cart).sort((a, b) => {
    const aName = itemsById.get(a[0])?.name ?? a[0];
    const bName = itemsById.get(b[0])?.name ?? b[0];
    return aName.localeCompare(bName);
  });

  const count = getCartCount(cart);

  return (
    <>
      <div className={`scrim ${open ? "scrimOpen" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "drawerOpen" : ""}`} aria-hidden={!open}>
        <div className="drawerHeader">
          <div>
            <div className="drawerTitle">Your cart</div>
            <div className="drawerSubtitle">{count ? `${count} snack(s) adopted` : "Empty, but hopeful."}</div>
          </div>
          <button className="iconBtn" onClick={onClose} type="button" aria-label="Close cart">
            ✕
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="drawerEmpty">
            <div className="bigEmoji" aria-hidden="true">
              🧺
            </div>
            <div className="muted">
              Your cart is doing its best impression of a tumbleweed. Add something sparkly.
            </div>
          </div>
        ) : (
          <>
            <ul className="cartList">
              {entries.map(([id, qty]) => {
                const item = itemsById.get(id);
                return (
                  <li className="cartRow" key={id}>
                    <div className="cartThumbWrap">
                      {item ? <img className="cartThumb" src={item.imageUrl} alt={item.name} /> : <div />}
                    </div>
                    <div className="cartInfo">
                      <div className="cartName">{item?.name ?? id}</div>
                      <div className="qtyControls">
                        <div className="qtyPill" aria-label={`Quantity ${qty}`}>
                          {qty}
                        </div>
                        <button className="btn btnLink" onClick={() => onRemove(id)} type="button">
                          remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="drawerFooter">
              <button className="btn btnGhost" onClick={onClear} type="button">
                Clear cart
              </button>
              <div className="muted small">
                Tip: this cart persists on refresh (it's clingy like that).
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
