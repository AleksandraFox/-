import products from "../data/products";
import ProductCard from "./ProductCard";
import "../styles/Favorites.css";

function Favorites({
  favorites,
  cart,
  onFavorite,
  onAddToCart,
}) {
  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id)
  );

  return (
    <section className="favorites" id="favorites">
      <h2>❤️ Избранное</h2>

      {favoriteProducts.length === 0 ? (
        <div className="empty-favorites">
          <h3>Пока ничего нет</h3>
          <p>Нажмите ❤️ на понравившейся смеси.</p>
        </div>
      ) : (
        <div className="products-grid">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              favorites={favorites}
              cart={cart}
              onFavorite={onFavorite}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;