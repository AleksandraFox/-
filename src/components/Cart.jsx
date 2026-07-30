import "../styles/Cart.css";

function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart" id="cart">
      <h2>🛒 Корзина</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Корзина пуста</h3>
          <p>Добавьте товары из каталога.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <div className="cart-left">

                  <div className="cart-emoji">
                    {item.emoji}
                  </div>

                  <div>

                    <h3>{item.name}</h3>

                    <p>{item.price} ₽</p>

                  </div>

                </div>

                <div className="cart-right">

                  <button
                    className="quantity-btn"
                    onClick={() => onDecrease(item.id)}
                  >
                    −
                  </button>

                  <span className="quantity">
                    {item.quantity}
                  </span>

                  <button
                    className="quantity-btn"
                    onClick={() => onIncrease(item.id)}
                  >
                    +
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    🗑
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h3>
              Итого: {totalPrice} ₽
            </h3>

            <button
              className="checkout-btn"
              onClick={onCheckout}
            >
              📦 Оформить заказ
            </button>

          </div>

        </>
      )}

    </section>
  );
}

export default Cart;