import express from "express"
import mongoose from "mongoose"
import db from "../src/config/db.js"
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js"
import cartRoutes from "./routes/cartRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import cors from "cors"

const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))

// DATABASE

db.connect();

// Routes
app.use("/api",userRoutes);
app.use("/api",productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/orders",orderRoutes)
export default app;