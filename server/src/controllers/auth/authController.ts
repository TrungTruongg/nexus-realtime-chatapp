import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { ObjectId } from "mongodb";
import client from "../../config/database";

const getDB = () => client.db("db_nexus");

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

if (!JWT_SECRET || !JWT_REFRESH_SECRET) {
  throw new Error("JWT_SECRET or JWT_REFRESH_SECRET is not defined");
}

export const refreshToken = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res
        .status(401)
        .json({ success: false, message: "Refresh token is required" });
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as {
      id?: string;
    };

    if (!decoded.id) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid refresh token" });
    }

    const user = await getDB()
      .collection("users")
      .findOne({ _id: new ObjectId(decoded.id) });

    if (!user || user.refreshToken !== refreshToken) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid refresh token" });
    }

    const newAccessToken = jwt.sign(
      { id: user._id, msnv: user.msnv, roles: user.role },
      JWT_SECRET,
      { expiresIn: "15m" },
    );

    res.json({ success: true, token: newAccessToken });
  } catch (err) {
    return res
      .status(403)
      .json({ success: false, message: "Refresh token expired or invalid" });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const { email, fullName, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const existingUser = await collection.findOne({ email: email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const user = {
      email: email,
      fullName: fullName,
      password: hashedPassword,
      is_active: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastLogin: null,
    };

    const result = await collection.insertOne(user);
    const insertedUser = { ...user, _id: result.insertedId };

    const token = jwt.sign(
      {
        id: insertedUser._id,
        email: insertedUser.email,
      },
      JWT_SECRET,
      { expiresIn: "7d" },
    );

    const newRefreshToken = jwt.sign(
      {
        id: insertedUser._id,
        email: insertedUser.email,
      },
      JWT_REFRESH_SECRET,
      { expiresIn: "7d" },
    );

    await collection.updateOne(
      { _id: insertedUser._id },
      { $set: { refreshToken: newRefreshToken } },
    );

    const { password: _, ...userResponse } = insertedUser;

    res.json({
      success: true,
      data: {
        user: userResponse,
        token,
        refreshToken: newRefreshToken,
      },
      message: "Registration and login successful",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

// Login
export const login = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await collection.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid User" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Your account and/or password is incorrect, please try again",
      });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" },
    );

    const newRefreshToken = jwt.sign(
      { id: user._id, email: user.email },
      JWT_REFRESH_SECRET,
      { expiresIn: "7d" },
    );

    await collection.updateOne(
      { _id: user._id },
      { $set: { lastLogin: new Date(), refreshToken: newRefreshToken } },
    );

    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: {
        user: userResponse,
        token,
        refreshToken: newRefreshToken,
      },
      message: "Login successful",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const collection = getDB().collection("users");
    const { email } = req.body;

    const user = await collection.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid User" });
    }

    await collection.updateOne(
      { _id: user._id },
      { $set: { lastLogin: new Date(), isOnline: false } },
    );

    res.json({
      success: true,
      message: "Logout successful",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: message });
  }
};

//Google Login
export const googleAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const collection = getDB().collection("users");

    const { email, name, picture, family_name, given_name } = req.body;

    if (!email || !name) {
      return res.status(400).json({
        success: false,
        message: "Email and name are required from Google",
      });
    }

    // Find user by email
    let user = await collection.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      const randomPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      const newUser = {
        fullName: given_name + " " + family_name,
        username: email.split("@")[0],
        email: email.toLowerCase(),
        password: hashedPassword,
        avatar: picture || null,   
        authProvider: "google",
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastLogin: new Date(),
      };

      const result = await collection.insertOne(newUser);
      user = { ...newUser, _id: result.insertedId };
    } else {    
      await collection.updateOne(
        { _id: user._id },
        {
          $set: {
            lastLogin: new Date(),
            avatar: picture || user.avatar,
            is_active: true,
          },
        },
      );
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" },
    );

    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      data: {
        user: {
          _id: userResponse._id,
          fullName: userResponse.fullName,
          email: userResponse.email,
          avatar: userResponse.avatar,
          authProvider: userResponse.authProvider || "google",
          lastLogin: userResponse.lastLogin,
        },
        token,
      },
      message: "Google login successful",
    });
  } catch (error) {
    console.error("Google auth error:", error);
    next(error);
  }
};
