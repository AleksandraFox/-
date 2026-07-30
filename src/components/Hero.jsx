import "../styles/Hero.css";
import hookah from "../assets/hookah-smoke.png";
function Hero() {
  return (
    <section 
className="hero"
style={{
backgroundImage:`url(${hookah})`
}}
>

<div className="hero-overlay"></div>


<div className="hero-content">



        <h1>

          Создай свою идеальную смесь

        </h1>



        <p>

          Создаем яркие, дымные вкусы под любое настроение

        </p>



        <a href="#catalog" className="hero-btn">

          Смотреть каталог

        </a>



      </div>

</section>
  );
}

export default Hero;