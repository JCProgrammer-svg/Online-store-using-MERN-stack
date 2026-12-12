import express from "express";
import orderController from "../controllers/orderController.js";
import authMiddleware from "../middlewares/authMiddleware.js"

const router = express.Router();


// PLACE ORDER
router.post(
    "/create",
    authMiddleware,
    orderController.createOrder
);


// GET MY ORDERS
router.get(
    "/my-orders",
    authMiddleware,
    orderController.getMyOrders
);


export default router;