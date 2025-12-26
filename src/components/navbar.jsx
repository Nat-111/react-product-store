import { Link } from "react-router-dom";
import "./navbar.css";
import { useShoppingCart } from "../context/ShoppingCartContext";

export function Navbar() {
  const { cartQuantity, openCart } = useShoppingCart();

  return (
    <nav className="flex navbar">
      <Link to="/">Home</Link> |{" "}
      <Link to="/about">About</Link> |{" "}
      <Link to="/store">Store</Link>

      <button className="button cart-btn" onClick={openCart}>
        <span className="material-symbols-outlined">shopping_cart</span>
        {cartQuantity > 0 && (
          <div className="cart-badge rounded">{cartQuantity}</div>
        )}
      </button>
    </nav>
  );
}