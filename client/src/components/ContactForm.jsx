import { useState } from "react";
import { api } from "../services/api.js";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });
    try {
      await api.sendMessage(form);
      setStatus({ type: "success", text: "Сообщение отправлено. Мы скоро свяжемся с вами." });
      setForm({ name: "", contact: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <p className="eyebrow">ЕСТЬ ВОПРОС?</p>
        <h2>Давайте приведём ваш велосипед <em>в порядок.</em></h2>
        <p>Оставьте сообщение — мы ответим и поможем разобраться, какой ремонт нужен.</p>
        <div className="contact-detail"><span>✉</span> velomaster@mail.ru</div>
        <div className="contact-detail"><span>◷</span> Пн–Сб, 9:00–18:00</div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label>
          Ваше имя
          <input name="name" value={form.name} onChange={update} placeholder="Как к вам обращаться?" required maxLength="60" />
        </label>
        <label>
          Телефон или почта
          <input name="contact" value={form.contact} onChange={update} placeholder="Как с вами связаться?" required maxLength="120" />
        </label>
        <label>
          Сообщение
          <textarea name="message" value={form.message} onChange={update} placeholder="Расскажите, что случилось с велосипедом..." required rows="4" maxLength="1500" />
        </label>
        <button className="button button-dark" type="submit" disabled={sending}>
          {sending ? "Отправляем..." : "Отправить сообщение"} <span>↗</span>
        </button>
        {status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}
        <small>Нажимая кнопку, вы отправляете данные для обратной связи.</small>
      </form>
    </section>
  );
}
