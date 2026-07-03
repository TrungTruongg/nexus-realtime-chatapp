import express, { Express } from "express";
import cors from "cors";
import "dotenv/config";
import { createServer } from "http";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import notificationRoutes from "./routes/notificationRoutes";
import messageRoutes from "./routes/messageRoutes";
import { connectDB } from "./config/database";
import { initializeSocket } from "./socket";

const app: Express = express();
const port = process.env.PORT || 6969;

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://nexus-chat-realtime.vercel.app/",
    "https://nexus-chat-realtime.vercel.app/login",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// API Routes
app.use("/api", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/messages", messageRoutes);

// Create HTTP server and attach Socket.IO
const server = createServer(app);
initializeSocket(server, corsOptions);

server.listen(port, async () => {
  try {
    await connectDB();
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Socket.IO listening for connections`);
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
});
