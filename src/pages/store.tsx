import myMovies from "../data/items.js";
import { StoreCard } from "./StoreCard.jsx";
import "./storecard.css";

export function Store() {
  return (
    <>
      <h1>Store</h1>
      <p>
        Welcome to our movie store! Explore our collection and find your next
        favorite film.
      </p>

      <div className="store-head">
        {myMovies.map((movie) => (
          <StoreCard movies={movie} key={movie.id} />
        ))}
      </div>
    </>
  );
}
