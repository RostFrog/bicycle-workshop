export default function Header() {
  return (
    <header className="header">
      <a className="brand" href="#home" aria-label="ВелоМастерская — главная">
        <span className="brand-mark">В</span>
        <span>Вело<span className="brand-light">Мастерская</span></span>
      </a>
      <nav className="nav">
        <a href="#about">О нас</a>
        <a href="#gallery">Работы</a>
        <a href="#news">Новости</a>
        <a href="#contact">Контакты</a>
      </nav>
      <a className="header-phone" href="#contact">Записаться <span>↗</span></a>
    </header>
  );
}
