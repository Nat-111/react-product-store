import { useShoppingCart } from "../context/ShoppingCartContext";
import storeItems from "../data/items";
import "./shoppingCart.css";

export function ShoppingCart() {
  const {
    cartItems,
    closeCart,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeFromCart,
  } = useShoppingCart();

  // ✅ Fixed total calculation (no duplicates, safe Number conversion)
  const total = cartItems.reduce((sum, cartItem) => {
    const item = storeItems.find((i) => i.id === cartItem.id);
    const price = Number(item?.price ?? 0);
    return sum + price * cartItem.quantity;
  }, 0);

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <header className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-btn" onClick={closeCart}>✕</button>
        </header>

        {cartItems.length === 0 ? (
          <p className="empty">Your cart is empty</p>
        ) : (
          <div className="cart-items">
            {cartItems.map((cartItem) => {
              const item = storeItems.find((i) => i.id === cartItem.id);
              if (!item) return null;

              const price = Number(item.price ?? 0);
              const lineTotal = price * cartItem.quantity;

              return (
                <div key={cartItem.id} className="cart-item">
                  <div className="item-info">
                    <strong>{item.name}</strong>
                    <p className="price">${price.toFixed(2)} × {cartItem.quantity}</p>
                    <p className="line-total">Line Total: ${lineTotal.toFixed(2)}</p>
                  </div>

                  <div className="controls">
                    <button 
                      onClick={() => decreaseCartQuantity(item.id)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <span className="qty">{cartItem.quantity}</span>
                    <button 
                      onClick={() => increaseCartQuantity(item.id)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <footer className="cart-footer">
          <div className="total">Total: ${total.toFixed(2)}</div>
          <button className="checkout-btn">Checkout →</button>
        </footer>
      </aside>
    </div>
  );
}