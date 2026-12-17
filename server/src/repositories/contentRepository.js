const path = require("path");
const JsonRepository = require("./jsonRepository");
const { dataDir } = require("../config/paths");

const newsRepository = new JsonRepository(path.join(dataDir, "news.json"));
const galleryRepository = new JsonRepository(path.join(dataDir, "gallery.json"));
const messagesRepository = new JsonRepository(path.join(dataDir, "messages.json"));
const adminsRepository = new JsonRepository(path.join(dataDir, "admins.json"));

module.exports = {
  newsRepository,
  galleryRepository,
  messagesRepository,
  adminsRepository
};
