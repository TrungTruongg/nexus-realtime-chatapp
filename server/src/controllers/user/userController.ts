import client from "../../config/database";
import { ObjectId } from "mongodb";
import { Request, Response } from "express";

const getDB = () => client.db("db_nexus");

export const getUsers = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const results = await collection
      .find({}, { projection: { password: 0 } })
      .toArray();
    // const processedResults = results.map((user) => ({
    //   ...user,
    //   role: user.roles,
    // }));

    res.json(results);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

// Update user profile
export const updateUser = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const { id } = req.params;
    const {
      fullName
    } = req.body;

    const user = await collection.findOne({ _id: new ObjectId(id) });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    const updateFields: any = {
      updatedAt: new Date(),
    };

    if (fullName) updateFields.fullName = fullName;

    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateFields },
      { returnDocument: "after" },
    );

    if (!result) {
      return res.status(404).json({ error: "User not found" });
    }

    const { password: _, ...userResponse } = result;

    res.json({
      success: true,
      user: userResponse,
      message: "User updated successfully",
    });
  } catch (err) {
    res.status(500).json({ error: "Error when updating user" });
  }
};
