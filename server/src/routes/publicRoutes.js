const express = require("express");
const controller = require("../controllers/publicController");

const router = express.Router();
router.get("/content", controller.getContent);
router.post("/contact", controller.sendContact);

module.exports = router;
