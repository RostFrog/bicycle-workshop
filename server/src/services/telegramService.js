async function sendContactNotification(message) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Если настройки не заданы, сайт продолжает работать без Telegram.
  if (!token || !chatId) {
    return { sent: false, reason: "Telegram не настроен" };
  }

  const text = [
    "Новое сообщение с сайта ВелоМастерская",
    `Имя: ${message.name}`,
    `Контакт: ${message.contact}`,
    `Сообщение: ${message.message}`
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text })
  });

  const result = await response.json();
  if (!response.ok || !result.ok) {
    throw new Error("Telegram не принял уведомление");
  }
  return { sent: true };
}

module.exports = { sendContactNotification };
