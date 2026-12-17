import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Gallery from "./components/Gallery.jsx";
import News from "./components/News.jsx";
import ContactForm from "./components/ContactForm.jsx";
import { api } from "./services/api.js";

const fallback = {
  gallery: [],
  news: []
};

export default function App() {
  const [content, setContent] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getContent()
      .then(setContent)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow eyebrow-light">ВЕЛОМАСТЕРСКАЯ • РЕМОНТ И УХОД</p>
            <h1>Ваш велосипед.<br /><em>Наша забота.</em></h1>
            <p className="hero-description">
              Ремонтируем, настраиваем и обслуживаем велосипеды,
              чтобы каждая поездка приносила удовольствие.
            </p>
            <a className="button button-lime" href="#contact">Обсудить ремонт <span>↗</span></a>
          </div>
          <div className="hero-stamp">
            <span>ЕЗДИТЬ</span><strong>С</strong><span>УДОВОЛЬСТВИЕМ</span>
          </div>
          <div className="hero-bottom"><span>КАЧЕСТВЕННЫЙ РЕМОНТ</span><span>ПОНЯТНЫЙ СЕРВИС</span><span>ВНИМАНИЕ К ДЕТАЛЯМ</span></div>
        </section>

        <section className="about-section section" id="about">
          <div className="about-number">01 / О НАС</div>
          <div className="about-main">
            <h2>Мастерская для тех,<br />кто любит <em>движение.</em></h2>
            <p>
              Мы помогаем поддерживать велосипеды в хорошем состоянии:
              проводим диагностику, устраняем неисправности и выполняем
              регулярное обслуживание. Объясняем, что именно нужно сделать,
              и согласовываем работу до начала ремонта.
            </p>
          </div>
          <div className="about-stat"><strong>100%</strong><span>внимания каждой детали</span></div>
        </section>

        {loading ? <div className="loading">Загружаем материалы...</div> : null}
        {error ? <div className="error-banner">Не удалось загрузить новости и галерею: {error}</div> : null}
        <Gallery items={content.gallery || []} />
        <News items={content.news || []} />
        <ContactForm />
      </main>
      <footer className="footer">
        <a className="brand brand-footer" href="#home">
          <span className="brand-mark">В</span>
          <span>Вело<span className="brand-light">Мастерская</span></span>
          </a>
        <p>Ремонт, которому можно доверять.</p>
        <nav>
          <a href="#about">О нас</a>
          <a href="#gallery">Работы</a>
          <a href="#news">Новости</a>
          <a href="#contact">Контакты</a>
          <a href="/admin/login">Админка</a>
          </nav>
        <small>© {new Date().getFullYear()} ВелоМастерская</small>
      </footer>
    </>
  );
}
