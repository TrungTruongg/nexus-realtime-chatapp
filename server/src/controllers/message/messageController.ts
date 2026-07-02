import client from "../../config/database";
import { Request, Response } from "express";

const getDB = () => client.db("db_nexus");

export const getMessagesBetween = async (req: Request, res: Response) => {
  try {
    const { user1, user2 } = req.query;
    if (!user1 || !user2 || typeof user1 !== "string" || typeof user2 !== "string") {
      return res.status(400).json({ success: false, message: "Missing user1 or user2 query params" });
    }

    const collection = getDB().collection("messages");
    const messages = await collection
      .find({
        $or: [
          { senderId: user1, recipientId: user2 },
          { senderId: user2, recipientId: user1 },
        ],
      })
      .sort({ createdAt: 1 })
      .toArray();

    res.json(messages);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { senderId, recipientId, content } = req.body;
    if (!senderId || !recipientId || !content) {
      return res.status(400).json({ success: false, message: "senderId, recipientId and content are required" });
    }

    const collection = getDB().collection("messages");
    const message = {
      senderId,
      recipientId,
      content,
      createdAt: new Date(),
      status: "sent",
    };

    const result = await collection.insertOne(message);
    res.json({ success: true, message: { ...message, _id: result.insertedId } });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};
