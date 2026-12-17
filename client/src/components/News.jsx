function formatDate(value) {
  if (!value) return "";
  // Поддерживаем и старые даты в формате ДД.ММ.ГГГГ, и новые ISO-даты.
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(value)) return value;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("ru-RU");
}

export default function News({ items }) {
  return (
    <section className="section news-section" id="news">
      <div className="section-heading">
        <div>
          <p className="eyebrow">ИЗ ЖИЗНИ МАСТЕРСКОЙ</p>
          <h2>Новости и <em>советы.</em></h2>
        </div>
      </div>
      {items.length === 0 ? (
        <p className="empty-state">Пока новостей нет.</p>
      ) : (
        <div className="news-grid">
          {items.map((item) => (
            <article className="news-card" key={item.id}>
              <p className="news-date">{formatDate(item.date)}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
