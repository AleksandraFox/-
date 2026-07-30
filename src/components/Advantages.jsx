import "../styles/Advantages.css";

function Advantages() {
  const advantages = [
    {
      icon: "🚚",
      title: "Быстрая доставка",
      text: "Доставим заказ в течение 24 часов.",
    },
    {
      icon: "🌿",
      title: "Натуральные ингредиенты",
      text: "Используем только качественное сырьё.",
    },
    {
      icon: "⭐",
      title: "Высокий рейтинг",
      text: "Нас рекомендуют тысячи покупателей.",
    },
  ];

  return (
    <section className="advantages">

      <h2>Почему выбирают нас</h2>

      <div className="advantages-grid">

        {advantages.map((item, index) => (
          <div className="advantage-card" key={index}>
            <div className="advantage-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Advantages;