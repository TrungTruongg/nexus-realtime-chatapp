import express from "express";
import { getMessagesBetween, sendMessage } from "../controllers/message/messageController";

const router = express.Router();

router.get("/conversation", getMessagesBetween);
router.post("/send", sendMessage);

export default router;
