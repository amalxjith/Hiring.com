const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");

const { getMessages } = require("../controllers/message.controller");

router.get("/:conversationId", protect, getMessages);

module.exports = router;
