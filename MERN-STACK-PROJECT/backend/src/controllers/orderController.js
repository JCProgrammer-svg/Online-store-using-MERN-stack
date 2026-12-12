import orderModel from "../models/orderModel.js";
import cartModel from "../models/cartModel.js";
import productModel from "../models/productModel.js";

// PLACE ORDER
const createOrder = async (req, res) => {
    try {

        const userId = req.user.id;

        const {
            name,
            email,
            phone,
            address,
            city,
            paymentMethod
        } = req.body;


        // CHECK CUSTOMER INFORMATION
        if (
            !name ||
            !email ||
            !phone ||
            !address ||
            !city ||
            !paymentMethod
        ) {
            return res.status(400).json({
                success: false,
                message: "All customer information is required"
            });
        }


        // GET USER CART
        const cart = await cartModel
            .findOne({ user: userId })
            .populate("items.product");


        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty"
            });
        }


        // CREATE ORDER ITEMS
        const orderItems = cart.items.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
            size: item.size,
            price: item.product.price
        }));


        // CALCULATE TOTAL
        let totalAmount = 0;

        cart.items.forEach((item) => {
            totalAmount += item.product.price * item.quantity;
        });


        // CREATE ORDER
        const order = await orderModel.create({
            user: userId,

            items: orderItems,

            customerInfo: {
                name,
                email,
                phone,
                address,
                city
            },

            paymentMethod,

            totalAmount
        });


        // CLEAR CART AFTER ORDER
        cart.items = [];

        await cart.save();


        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });


    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// GET USER ORDERS
const getMyOrders = async (req, res) => {
    try {

        const userId = req.user.id;

        const orders = await orderModel
            .find({ user: userId })
            .populate("items.product")
            .sort({ createdAt: -1 });


        return res.status(200).json({
            success: true,
            orders
        });


    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


export default {
    createOrder,
    getMyOrders
};