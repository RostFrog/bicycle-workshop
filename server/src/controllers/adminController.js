const fs = require("fs/promises");
const path = require("path");
const bcrypt = require("bcryptjs");
const contentService = require("../services/contentService");
const { adminsRepository } = require("../repositories/contentRepository");
const { uploadsDir } = require("../config/paths");

async function showLogin(req, res) {
  res.render("login", { error: "" });
}

async function login(req, res) {
  const { username, password } = req.body;
  const admins = await adminsRepository.readAll();
  const admin = admins.find((item) => item.username === username);

  if (!admin || !(await bcrypt.compare(password || "", admin.passwordHash))) {
    return res.status(401).render("login", { error: "Неверный логин или пароль." });
  }

  req.session.admin = { username: admin.username };
  res.redirect("/admin");
}

function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("workshop.sid");
    res.redirect("/admin/login");
  });
}

async function dashboard(req, res, next) {
  try {
    const [content, messages] = await Promise.all([
      contentService.getPublicContent(),
      contentService.getMessages()
    ]);
    res.render("dashboard", {
      username: req.session.admin.username,
      news: content.news,
      gallery: content.gallery,
      messages
    });
  } catch (error) {
    next(error);
  }
}

async function addNews(req, res, next) {
  try {
    const { title, text } = req.body;
    if (!title?.trim() || !text?.trim()) {
      return res.status(400).send("Заполните заголовок и текст новости.");
    }
    await contentService.addNews({ title, text });
    res.redirect("/admin");
  } catch (error) {
    next(error);
  }
}

async function deleteNews(req, res, next) {
  try {
    await contentService.deleteNews(req.params.id);
    res.redirect("/admin");
  } catch (error) {
    next(error);
  }
}

async function addGallery(req, res, next) {
  try {
    if (!req.file) return res.status(400).send("Выберите изображение.");
    const { title, category } = req.body;
    if (!title?.trim() || !["Ремонт", "Обслуживание"].includes(category)) {
      await fs.unlink(req.file.path).catch(() => {});
      return res.status(400).send("Укажите название и категорию.");
    }
    const image = `/uploads/${req.file.filename}`;
    await contentService.addGalleryItem({ title, image, category });
    res.redirect("/admin");
  } catch (error) {
    next(error);
  }
}

async function deleteGallery(req, res, next) {
  try {
    const item = await contentService.deleteGalleryItem(req.params.id);
    if (item?.image?.startsWith("/uploads/")) {
      const fileName = path.basename(item.image);
      await fs.unlink(path.join(uploadsDir, fileName)).catch(() => {});
    }
    res.redirect("/admin");
  } catch (error) {
    next(error);
  }
}

module.exports = {
  showLogin, login, logout, dashboard,
  addNews, deleteNews, addGallery, deleteGallery
};
