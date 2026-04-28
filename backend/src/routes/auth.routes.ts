import { Router } from "express";
import { register, login, logout, getMe } from "../controllers/auth.controller";
import { validate } from "../middlewares/validate";
import { protect } from "../middlewares/protect";
import { registerSchema, loginSchema } from "../middlewares/validate.schemas";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);
router.get("/me", protect, getMe); // Protected: returns the logged-in user

export default router;