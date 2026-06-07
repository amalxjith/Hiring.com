const socketIO = require("socket.io");

const Message = require("../models/message.model");

const onlineUsers = {};

const initializeSocket = (server) => {
  const io = socketIO(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // USER ONLINE
    socket.on("join", (userId) => {
      onlineUsers[userId] = socket.id;

      console.log("Online users:", onlineUsers);
    });

    // SEND MESSAGE
    socket.on("send_message", async (data) => {
      try {
        const { conversation, sender, receiver, message } = data;

        // SAVE TO DB
        const newMessage = await Message.create({
          conversation,
          sender,
          receiver,
          message,
        });

        // SEND TO RECEIVER
        const receiverSocketId = onlineUsers[receiver];

        if (receiverSocketId) {
          io.to(receiverSocketId).emit("receive_message", newMessage);
        }

        // SEND BACK TO SENDER
        socket.emit("message_sent", newMessage);
      } catch (error) {
        console.log(error);
      }
    });

    // DISCONNECT
    socket.on("disconnect", () => {
      console.log("User disconnected");

      for (const userId in onlineUsers) {
        if (onlineUsers[userId] === socket.id) {
          delete onlineUsers[userId];

          break;
        }
      }
    });
  });
};

module.exports = initializeSocket;
