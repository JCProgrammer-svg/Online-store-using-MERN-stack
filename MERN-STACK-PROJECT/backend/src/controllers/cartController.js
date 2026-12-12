import cartModel from "../models/cartModel.js";
import productModel from "../models/productModel.js";


// GET USER CART
const getCart = async (req, res) => {
    try {

        const userId = req.user.id;

        const cart = await cartModel
            .findOne({ user: userId })
            .populate("items.product");

        if (!cart) {
            return res.status(200).json({
                success: true,
                message: "Cart is empty",
                cart: {
                    items: [],
                    cartTotal: 0
                }
            });
        }

        let cartTotal = 0;

        cart.items.forEach((item) => {
            cartTotal += item.product.price * item.quantity;
        });

        return res.status(200).json({
            success: true,
            cart,
            cartTotal
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// ADD PRODUCT TO CART
const addToCart = async (req, res) => {
    try {

        const userId = req.user.id;

        const { productId, quantity, size } = req.body;

        if (!productId || !quantity || !size) {
            return res.status(400).json({
                success: false,
                message: "Product, quantity and size are required"
            });
        }

        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        let cart = await cartModel.findOne({ user: userId });

        // Create cart if user doesn't have one
        if (!cart) {

            cart = await cartModel.create({
                user: userId,
                items: [
                    {
                        product: productId,
                        quantity,
                        size
                    }
                ]
            });

            return res.status(201).json({
                success: true,
                message: "Product added to cart",
                cart
            });
        }

        // Check whether same product + same size already exists
        const existingItem = cart.items.find(
            (item) =>
                item.product.toString() === productId &&
                item.size === size
        );

        if (existingItem) {

            existingItem.quantity += quantity;

        } else {

            cart.items.push({
                product: productId,
                quantity,
                size
            });

        }

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Product added to cart",
            cart
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// UPDATE CART ITEM QUANTITY
const updateCartItem = async (req, res) => {
    try {

        const userId = req.user.id;

        const { productId, size, quantity } = req.body;

        if (!productId || !size || !quantity) {
            return res.status(400).json({
                success: false,
                message: "Product, size and quantity are required"
            });
        }

        if (quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            });
        }

        const cart = await cartModel.findOne({
            user: userId
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            (item) =>
                item.product.toString() === productId &&
                item.size === size
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            });
        }

        item.quantity = quantity;

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart updated",
            cart
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// REMOVE ITEM FROM CART
const removeFromCart = async (req, res) => {
    try {

        const userId = req.user.id;

        const { productId, size } = req.body;

        const cart = await cartModel.findOne({
            user: userId
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            (item) =>
                !(
                    item.product.toString() === productId &&
                    item.size === size
                )
        );

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Product removed from cart",
            cart
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// CLEAR CART
const clearCart = async (req, res) => {
    try {

        const userId = req.user.id;

        const cart = await cartModel.findOne({
            user: userId
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart not found"
            });
        }

        cart.items = [];

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Cart cleared",
            cart
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


export default {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
};