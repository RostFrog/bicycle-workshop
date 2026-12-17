const contentService = require("../services/contentService");
const { sendContactNotification } = require("../services/telegramService");

async function getContent(req, res, next) {
  try {
    res.json(await contentService.getPublicContent());
  } catch (error) {
    next(error);
  }
}

async function sendContact(req, res, next) {
  try {
    const { name, contact, message } = req.body;
    if (
      typeof name !== "string" || name.trim().length < 2 ||
      typeof contact !== "string" || contact.trim().length < 3 ||
      typeof message !== "string" || message.trim().length < 5
    ) {
      return res.status(400).json({ error: "Заполните все поля корректно." });
    }

    const saved = await contentService.addMessage({ name, contact, message });

    try {
      await sendContactNotification(saved);
    } catch (telegramError) {
      // Ошибка Telegram не отменяет сохранение сообщения.
      console.error("Ошибка Telegram:", telegramError.message);
    }

    res.status(201).json({ message: "Сообщение сохранено." });
  } catch (error) {
    next(error);
  }
}

module.exports = { getContent, sendContact };
