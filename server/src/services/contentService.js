const {
  newsRepository,
  galleryRepository,
  messagesRepository
} = require("../repositories/contentRepository");

function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

const contentService = {
  async getPublicContent() {
    const [news, gallery] = await Promise.all([
      newsRepository.readAll(),
      galleryRepository.readAll()
    ]);
    return {
      news: news.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      gallery
    };
  },

  async addNews({ title, text }) {
    return newsRepository.addWithFactory((items) => ({
      id: nextId(items),
      title: title.trim(),
      text: text.trim(),
      date: new Date().toISOString()
    }));
  },

  async deleteNews(id) {
    return newsRepository.removeById(id);
  },

  async addGalleryItem({ title, image, category }) {
    return galleryRepository.addWithFactory((items) => ({
      id: nextId(items), title: title.trim(), image, category
    }));
  },

  async deleteGalleryItem(id) {
    const items = await galleryRepository.readAll();
    const found = items.find((item) => String(item.id) === String(id));
    if (!found) return null;
    await galleryRepository.removeById(id);
    return found;
  },

  async addMessage({ name, contact, message }) {
    return messagesRepository.addWithFactory((items) => ({
      id: nextId(items),
      name: name.trim(),
      contact: contact.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString()
    }));
  },

  async getMessages() {
    return (await messagesRepository.readAll()).sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }
};

module.exports = contentService;
