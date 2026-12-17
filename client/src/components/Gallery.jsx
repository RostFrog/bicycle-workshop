import { useMemo, useState } from "react";

const categories = ["Все работы", "Ремонт", "Обслуживание"];

export default function Gallery({ items }) {
  const [selectedCategory, setSelectedCategory] = useState("Все работы");

  // Самодельный контрол: состояние кнопок управляет фильтрацией массива.
  const filteredItems = useMemo(() => {
    if (selectedCategory === "Все работы") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-heading">
        <div>
          <p className="eyebrow">НАШИ РАБОТЫ</p>
          <h2>Заботимся о <em>каждой детали.</em></h2>
        </div>
        <p className="section-note">Примеры ремонта и обслуживания велосипедов в нашей мастерской.</p>
      </div>

      <div className="filter-controls" aria-label="Фильтр фотографий">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={selectedCategory === category ? "filter-button active" : "filter-button"}
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <p className="empty-state">В этой категории пока нет фотографий.</p>
      ) : (
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <article className="gallery-card" key={item.id}>
              <div className="gallery-image-wrap">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="image-category">{item.category}</span>
              </div>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
