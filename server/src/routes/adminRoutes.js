const express = require("express");
const controller = require("../controllers/adminController");
const { requireAdmin } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/login", controller.showLogin);
router.post("/login", controller.login);
router.post("/logout", requireAdmin, controller.logout);

router.get("/", requireAdmin, controller.dashboard);
router.post("/news", requireAdmin, controller.addNews);
router.post("/news/:id/delete", requireAdmin, controller.deleteNews);
router.post("/gallery", requireAdmin, upload.single("image"), controller.addGallery);
router.post("/gallery/:id/delete", requireAdmin, controller.deleteGallery);

module.exports = router;
