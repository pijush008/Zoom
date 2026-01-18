import { Server } from "socket.io";

const messages = {};

const connectToSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join-call", (roomId) => {
      socket.join(roomId);

      socket.to(roomId).emit("user-joined", socket.id);

      if (messages[roomId]) {
        messages[roomId].forEach(msg => {
          socket.emit("chat-message", msg.data, msg.sender, msg.socketId);
        });
      }
    });

    socket.on("signal", (toId, message) => {
      io.to(toId).emit("signal", socket.id, message);
    });

    socket.on("chat-message", ({ roomId, data, sender }) => {
      if (!messages[roomId]) messages[roomId] = [];

      messages[roomId].push({
        data,
        sender,
        socketId: socket.id,
      });

      io.to(roomId).emit("chat-message", data, sender, socket.id);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
      socket.rooms.forEach(room => {
        socket.to(room).emit("user-left", socket.id);
      });
    });
  });

  return io;
};

export default connectToSocket;
