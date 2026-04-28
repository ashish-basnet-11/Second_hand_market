import { Router } from "express";
import { createProductHandler, getProductsHandler, getProductByIdHandler } from "../controllers/product.controller";
import { validate } from "../middlewares/validate";
import { protect } from "../middlewares/protect";
import { createProductSchema } from "../middlewares/validate.schemas";

const router = Router();

// Public: anyone can browse listings
router.get("/", getProductsHandler);
router.get("/:id", getProductByIdHandler);

// Protected: only authenticated users can create a listing
router.post("/", protect, validate(createProductSchema), createProductHandler);

export default router;