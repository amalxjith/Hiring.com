const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/auth.middleware");

const {
  createConversation,
  getMyConversations,
  searchUserByEmail,
} = require("../controllers/conversation.controller");

router.post("/", protect, createConversation);

router.get("/", protect, getMyConversations);

router.get("/search-user", protect, searchUserByEmail);

module.exports = router;
