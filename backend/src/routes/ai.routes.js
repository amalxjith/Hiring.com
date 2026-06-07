const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");

const { chatWithAI } = require("../controllers/ai.controller");

router.post("/chat", protect, chatWithAI);

module.exports = router;
