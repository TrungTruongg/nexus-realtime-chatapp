import { Router } from "express";
import {
  login,
  register,
  logout,
  refreshToken,
  googleAuth,
} from "../controllers/auth/authController";

const router = Router();

router.post("/auth/register", register);
router.post("/auth/login", login);
router.post("/auth/google", googleAuth);
router.post("/auth/logout", logout);
router.post("/auth/refresh-token", refreshToken);

export default router;
