import "./storecard.css";
import { useShoppingCart } from "../context/ShoppingCartContext.tsx";
import {FormatCurrency} from "../utilities/formatCurrency.ts";

export function StoreCard({ movies }) {   
  const {getItemQuantity, increaseCartQuantity, decreaseCartQuantity, removeFromCart} = useShoppingCart();
  const quantity = getItemQuantity(movies.id);
  return (
    <div className="store-card">
      <img src={movies.src} alt={movies.name} />
      <h2>{movies.name}</h2>

      <div className="card-info">
        <span className="genre">Genre: {movies.genre}</span>
        <span className="price">{FormatCurrency(movies.price)}</span>
      </div>

      <p className="rating">⭐ {movies.rating}</p>
      <div>

      {
  quantity === 0
  ? (
    <button className="add-to-cart-btn" onClick={() => increaseCartQuantity(movies.id)}>Add to Cart</button>
  ) 
  :(
    <div className="quantity-controls">
      <div className="quantity-row">
        <button className="quantity-btn minus" onClick={() => decreaseCartQuantity(movies.id)}>-</button>
        <span className="quantity-value">{quantity} in cart</span>
        <button className="quantity-btn plus" onClick={() => increaseCartQuantity(movies.id)}>+</button>
      </div>
      <button className="remove-btn" onClick={() => removeFromCart(movies.id)}>Remove</button>
    </div>
  )
  
  
}

      </div>
    </div>
  );
}
