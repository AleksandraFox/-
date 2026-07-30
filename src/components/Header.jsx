import "../styles/Header.css";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        💨 Больше дыма
      </div>

      <nav>

        <a href="#hero">Главная</a>

        <a href="#catalog">Каталог</a>

        <a href="#favorites">Избранное</a>

        <a href="#cart">Корзина</a>

        <a href="#reviews">Отзывы</a>

      </nav>

    </header>
  );
}

export default Header;