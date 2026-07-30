import "../styles/Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <h2>💨 Больше дыма</h2>

      <p>
       Натуральные яркие вкусы
      </p>

      <div className="footer-links">

        <a href="#hero">Главная</a>

        <a href="#catalog">Каталог</a>

        <a href="#favorites">Избранное</a>

        <a href="#cart">Корзина</a>

      </div>

      <p className="copyright">
        © {year} Больше дыма
      </p>

    </footer>
  );
}

export default Footer;