import { Server as HttpServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import { ObjectId } from "mongodb";
import client from "./config/database";

const getDB = () => client.db("db_nexus");
const usersCollection = () => getDB().collection("users");

const onlineUsers = new Map<string, string>();

const getUserFullName = async (userId: string) => {
  try {
    const user = await usersCollection().findOne(
      { _id: new ObjectId(userId) },
      { projection: { fullName: 1 } },
    );
    return user?.fullName ?? null;
  } catch (error) {
    return null;
  }
};

export const initializeSocket = (
  server: HttpServer,
  corsOptions: Record<string, unknown>,
) => {
  const io = new SocketIOServer(server, {
    cors: corsOptions,
    transports: ["websocket", "polling"],
  });

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.emit("users:online", Array.from(onlineUsers.keys()));

    socket.on("user:online", async (userId: string) => {
      onlineUsers.set(userId, socket.id);
      io.emit("users:online", Array.from(onlineUsers.keys()));

      const fullName = await getUserFullName(userId);
      console.log(
        `User ${fullName ?? userId} is online. Total online: ${onlineUsers.size}`,
      );
    });

    socket.on("message:send", (data: any) => {
      const { senderId, recipientId, message } = data;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit("message:receive", {
          senderId,
          content: message.content,
          createdAt: message.createdAt,
          _id: message._id,
        });
      }

      socket.emit("message:sent", message);
    });

    socket.on("typing:start", (data: any) => {
      const { senderId, recipientId } = data;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit("typing:indicator", { senderId });
      }
    });

    socket.on("typing:stop", (data: any) => {
      const { senderId, recipientId } = data;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit("typing:stop", { senderId });
      }
    });

    socket.on("notification:send", (data: any) => {
      const { recipientId, notification } = data;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit("notification:receive", notification);
      }
    });

    socket.on("disconnect", async () => {
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          io.emit("users:online", Array.from(onlineUsers.keys()));

          const fullName = await getUserFullName(userId);
          console.log(`User ${fullName ?? userId} went offline`);
          break;
        }
      }
    });
  });

  return io;
};
