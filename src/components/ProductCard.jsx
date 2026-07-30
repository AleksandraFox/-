import "./../styles/ProductCard.css";

function ProductCard({
  product,
  favorites,
  cart,
  onFavorite,
  onAddToCart,
}) {
  const isFavorite = favorites.includes(product.id);

  const inCart = cart.find((item) => item.id === product.id);

  return (
    <div className="product-card">

      <button
        className="favorite-btn"
        onClick={() => onFavorite(product.id)}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <div className="product-emoji">
        {product.emoji}
      </div>

      <h3>{product.name}</h3>

      <p className="description">
        {product.description}
      </p>

      <div className="category">
        {product.category}
      </div>

      <div className="rating">
        ⭐ {product.rating}
      </div>

      <div className="price">
        {product.price} ₽
      </div>

      <button
        className="cart-btn"
        onClick={() => onAddToCart(product)}
      >
        {inCart ? "✅ В корзине" : "🛒 Добавить"}
      </button>

    </div>
  );
}

export default ProductCard;