import { useState } from "react";

import "./styles/App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Favorites from "./components/Favorites";
import Cart from "./components/Cart";
import Advantages from "./components/Advantages";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

function App() {


  const [favorites, setFavorites] = useState([]);

  function changeFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favoriteId) => favoriteId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

 

  const [cart, setCart] = useState([]);

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  }

  function increaseQuantity(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function checkout() {
    if (cart.length === 0) {
      alert("Корзина пуста.");
      return;
    }

    alert("Спасибо за заказ! ❤️");

    setCart([]);
  }

  return (
    <>
      <Header />

      <Hero />

      <Catalog
        favorites={favorites}
        cart={cart}
        onFavorite={changeFavorite}
        onAddToCart={addToCart}
      />
<div className="smoke smoke1"></div>
<div className="smoke smoke2"></div>
      <Favorites
        favorites={favorites}
        cart={cart}
        onFavorite={changeFavorite}
        onAddToCart={addToCart}
      />

      <Cart
        cart={cart}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onCheckout={checkout}
      />

      <Advantages />

      <Reviews />

      <Footer />
    </>
  );
}

export default App;