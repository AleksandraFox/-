import { useState } from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";
import "../styles/Catalog.css";

function Catalog({
  favorites,
  cart,
  onFavorite,
  onAddToCart,
}) {
  const [category, setCategory] = useState("Все");
  const [sortBy, setSortBy] = useState("popular");

  let filteredProducts = products;

  if (category !== "Все") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );
  }

  switch (sortBy) {
    case "price":
      filteredProducts = [...filteredProducts].sort(
        (a, b) => a.price - b.price
      );
      break;

    case "rating":
      filteredProducts = [...filteredProducts].sort(
        (a, b) => b.rating - a.rating
      );
      break;

    case "name":
      filteredProducts = [...filteredProducts].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    default:
      filteredProducts = [...filteredProducts].sort(
        (a, b) => Number(b.isPopular) - Number(a.isPopular)
      );
  }

  return (
    <section className="catalog" id="catalog">

      <h2>Каталог смесей</h2>

      <div className="catalog-controls">

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Все</option>
          <option>Фруктовые</option>
          <option>Освежающие</option>
          <option>Десертные</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="popular">Сначала популярные</option>
          <option value="rating">По рейтингу</option>
          <option value="price">По цене</option>
          <option value="name">По названию</option>
        </select>

      </div>

      <div className="products-grid">

        {filteredProducts.map((product) => (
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

    </section>
  );
}

export default Catalog;