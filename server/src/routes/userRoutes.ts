import express from "express";
import {
  getUsers,
  updateUser,
  sendFriendRequest,
  acceptFriendRequest,
  addFavorite,
  changePassword,
} from "../controllers/user/userController";
import upload from "../middleware/upload";

const router = express.Router();

router.get("/", getUsers);
router.post("/friends/request", sendFriendRequest);
router.post("/friends/accept", acceptFriendRequest);
router.post("/:id/favorites", addFavorite);
router.put("/:id/password", changePassword);
router.put("/update/:id", upload.single("avatar"), updateUser);

export default router;
