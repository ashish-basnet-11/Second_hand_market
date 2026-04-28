import { Router } from "express";
import { getSignature } from "../controllers/cloudinary.controller";
import { protect } from "../middlewares/protect";

const router = Router();

// Only authenticated users should be able to get a signature for uploading
router.get("/sign", protect, getSignature);

export default router;
