import client from "../../config/database";
import { ObjectId } from "mongodb";
import { Request, Response } from "express";
import bcrypt from "bcryptjs";

const getDB = () => client.db("db_nexus");

const getUserIdList = (value: unknown) => {
  if (!Array.isArray(value)) return [];
  return value
    .filter(Boolean)
    .map((item) => {
      if (typeof item === "string") return item.toString();
      if (item && typeof item === "object") {
        // support different shapes: { contactId }, { id }, { _id }
        return (
          (item as any).contactId || (item as any).id || (item as any)._id || ""
        ).toString();
      }
      return "";
    })
    .filter(Boolean);
};

export const addFavorite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { contactId } = req.body;

    if (!id || !contactId) {
      return res.status(400).json({ success: false, message: "Missing id or contactId" });
    }

    const usersCollection = getDB().collection("users");
    const user = await usersCollection.findOne({ _id: new ObjectId(id) });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const contacts = Array.isArray(user.contacts) ? user.contacts : [];

    let found = false;
    let isFavorite = true;
    const newContacts = contacts.map((item: any) => {
      if (typeof item === "string") {
        if (item === contactId) {
          found = true;
          isFavorite = false;
          return { contactId: item, isFavorite: false };
        }
        return item;
      }

      if (item && typeof item === "object") {
        const cid = item.contactId || item.id || item._id;
        if (cid && cid.toString() === contactId) {
          found = true;
          isFavorite = !Boolean(item.isFavorite);
          return { ...item, isFavorite };
        }
        return item;
      }

      return item;
    });

    if (!found) {
      newContacts.push({ contactId, isFavorite: true });
    }

    await usersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { contacts: newContacts, updatedAt: new Date() } },
    );

    res.json({
      success: true,
      message: found
        ? isFavorite
          ? "Added to favorites"
          : "Removed from favorites"
        : "Added to favorites",
      isFavorite,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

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
export const sendFriendRequest = async (req: Request, res: Response) => {
  try {
    const { senderId, recipientId } = req.body;

    if (!senderId || !recipientId) {
      return res.status(400).json({
        success: false,
        message: "Sender and recipient are required",
      });
    }

    if (senderId === recipientId) {
      return res.status(400).json({
        success: false,
        message: "You cannot send a request to yourself",
      });
    }

    const usersCollection = getDB().collection("users");
    const sender = await usersCollection.findOne({ _id: new ObjectId(senderId) });
    const recipient = await usersCollection.findOne({
      _id: new ObjectId(recipientId),
    });

    if (!sender || !recipient) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const senderContacts = getUserIdList(sender.contacts);
    const recipientContacts = getUserIdList(recipient.contacts);

    if (
      senderContacts.includes(recipientId) ||
      recipientContacts.includes(senderId)
    ) {
      return res.json({
        success: true,
        message: "You are already friends",
      });
    }

    const senderRequests = getUserIdList(sender.sentRequests);
    const recipientRequests = getUserIdList(recipient.receivedRequests);

    if (
      senderRequests.includes(recipientId) ||
      recipientRequests.includes(senderId)
    ) {
      return res.json({
        success: true,
        message: "Friend request already pending",
      });
    }

    await usersCollection.updateOne(
      { _id: new ObjectId(senderId) },
      { $addToSet: { sentRequests: recipientId } },
    );
    await usersCollection.updateOne(
      { _id: new ObjectId(recipientId) },
      { $addToSet: { receivedRequests: senderId } },
    );

    res.json({
      success: true,
      message: "Friend request sent",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

export const acceptFriendRequest = async (req: Request, res: Response) => {
  try {
    const { senderId, recipientId } = req.body;

    if (!senderId || !recipientId) {
      return res.status(400).json({
        success: false,
        message: "Sender and recipient are required",
      });
    }

    const usersCollection = getDB().collection("users");
    const sender = await usersCollection.findOne({ _id: new ObjectId(senderId) });
    const recipient = await usersCollection.findOne({
      _id: new ObjectId(recipientId),
    });

    if (!sender || !recipient) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const senderContacts = getUserIdList(sender.contacts);
    const recipientContacts = getUserIdList(recipient.contacts);

    const senderUpdate: Record<string, unknown> = {
      $pull: {
        sentRequests: recipientId,
      },
    };

    const recipientUpdate: Record<string, unknown> = {
      $pull: {
        receivedRequests: senderId,
      },
    };

    if (!senderContacts.includes(recipientId)) {
      senderUpdate.$addToSet = {
        contacts: recipientId,
      };
    }

    if (!recipientContacts.includes(senderId)) {
      recipientUpdate.$addToSet = {
        contacts: senderId,
      };
    }

    await usersCollection.updateOne({ _id: new ObjectId(senderId) }, senderUpdate);
    await usersCollection.updateOne(
      { _id: new ObjectId(recipientId) },
      recipientUpdate,
    );

    res.json({
      success: true,
      message: "Friend request accepted",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const { id } = req.params;
    const {
      fullName,
      bio
    } = req.body;

    const avatarUrl = req.file?.path;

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

    if (bio) updateFields.bio = bio;

    if (avatarUrl) updateFields.avatar = avatarUrl;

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

export const changePassword = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;

    if (!id || !ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user id",
      });
    }

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters",
      });
    }

    const user = await collection.findOne({ _id: new ObjectId(id) });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    const isSamePassword = await bcrypt.compare(newPassword, user.password);

    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message: "New password must be different from current password",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { password: hashedPassword, updatedAt: new Date() } },
    );

    return res.json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return res.status(500).json({ success: false, message });
  }
};
