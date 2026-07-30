import "../styles/Reviews.css";

function Reviews() {
  const reviews = [
    {
      name: "Кузя",
      text: "Заказываю постоянно. Съедобно.",
    },
    {
      name: "Валерий",
      text: "Особенно порадовал норвежский лес. Очень необычно звучит, хорошо раскрываются древесные ноты. Жду выпуска парфюмной линейки.",
    },
    {
      name: "Алиса",
      text: "Доставили быстро. Брала летние вкусы.",
    },
  ];

  return (
    <section className="reviews" id="reviews">

      <h2>Отзывы клиентов</h2>

      <div className="reviews-grid">

        {reviews.map((review, index) => (
          <div className="review-card" key={index}>

            <h3>{review.name}</h3>

            <p>{review.text}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Reviews;