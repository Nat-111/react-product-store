import { Link } from "react-router-dom";
import "./home.css";

export function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Shop Quality Products 🛍️</h1>
          <p>
            Discover amazing products at great prices.  
            Add items to your cart and checkout easily.
          </p>

          <Link to="/store" className="hero-btn">
            Shop Now
          </Link>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <div className="feature-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your products delivered quickly</p>
        </div>

        <div className="feature-card">
          <h3>💳 Secure Payments</h3>
          <p>Safe and trusted payment options</p>
        </div>

        <div className="feature-card">
          <h3>🛒 Easy Shopping</h3>
          <p>Add, remove, and manage items easily</p>
        </div>
      </section>
    </>
  );
}
