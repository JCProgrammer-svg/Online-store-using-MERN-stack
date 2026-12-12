import express from "express";
import cartController from "../controllers/cartController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, cartController.getCart);

router.post("/add", authMiddleware, cartController.addToCart);

router.put("/update", authMiddleware, cartController.updateCartItem);

router.delete("/remove", authMiddleware, cartController.removeFromCart);

router.delete("/clear", authMiddleware, cartController.clearCart);

export default router;