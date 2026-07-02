import client from "../../config/database";
import { ObjectId } from "mongodb";
import { Request, Response } from "express";

const getDB = () => client.db("db_pms");

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("notifications");
    const results = await collection.find({}).toArray();
    res.json(results);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

export const createNotification = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("notifications");

    const { userId, type, title, description, createdBy } = req.body;
    const newNotification = {
      title: title,
      description: description,
      type: type,
      userId: userId,
      createdBy: createdBy,
      createdAt: new Date()
    };
    const result = await collection.insertOne(newNotification);
    res.json({ ...newNotification, _id: result.insertedId });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

// Delete 
export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("notifications");
    const taskId = req.params.id;

    await collection.deleteOne({
      _id: new ObjectId(taskId),
    });

    res.json({ success: true, message: "Notification deleted successfully" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};
