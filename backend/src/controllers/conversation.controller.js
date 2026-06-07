const Conversation = require("../models/conversation.model");
const User = require("../models/user.model");

// CREATE OR GET CONVERSATION
exports.createConversation = async (req, res) => {
  try {
    const { receiverId } = req.body;

    // CHECK EXISTING
    let conversation = await Conversation.findOne({
      participants: {
        $all: [req.user._id, receiverId],
      },
    });

    // CREATE NEW
    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, receiverId],
      });
    }

    res.json(conversation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET MY CONVERSATIONS
exports.getMyConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .populate("participants", "name email role")
      .sort({
        updatedAt: -1,
      });

    res.json(conversations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.searchUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    const user = await User.findOne({
      email,
    }).select("_id name email role");
    console.log(user,'user');
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  } catch (error) {
    console.log(error.message,'fff');
    res.status(500).json({
      message: error.message,
    });
  }
};
