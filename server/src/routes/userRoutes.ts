import express from "express";
import {
  getUsers,
  updateUser
} from "../controllers/user/userController";

const router = express.Router();

router.get("/", getUsers);
router.put("/update/:id", updateUser);

export default router;