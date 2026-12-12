import express, { Router } from "express";
import userController from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/create",userController.createUser);
router.post("/login",userController.loginUser);
router.get("/users", authMiddleware ,userController.getUser);
router.get("/user/:id",userController.getUserById);
router.put("/user-update/:id",userController.updateUser);
router.delete("/delete-user/:id",userController.deleterUser);


export default router;


