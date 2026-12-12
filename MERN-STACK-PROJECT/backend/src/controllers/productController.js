import productModel from "../models/productModel.js";
import userModel from "../models/userModels.js";

class productController {

    // CREATE PRODUCT

    async createProduct(req, res) {
   
        try {
       
            const { name, category, price, image, description, sizes} = req.body;

       
            // Validation
       
            if (!name) {
             return res.status(400).json({
                success: false,
                message: "Product name is required"
             });
         }

            if (!category) {
             return res.status(400).json({
                success: false,
                message: "Category is required"
             });
         }

            if (!price) {
             return res.status(400).json({
                 success: false,
                message: "Price is required"
            });
         }

            if (!image) {
              return res.status(400).json({
                success: false,
                message: "Product image is required"
            });
         }

            if (!description) {
              return res.status(400).json({
                success: false,
                message: "Description is required"
            });
         }

            if (!sizes || sizes.length === 0) {
             return res.status(400).json({
                success: false,
                message: "At least one size is required"
            });
         }

          const product = await productModel.create({
            name,
            category,
            price,
            image,
            description,
            sizes
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        console.log(`Server Error: ${error.message}`);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

    // GET ALL PRODUCTS
    async getProducts(req, res) {
        try {

            const products = await productModel.find();

            res.status(200).json({
                success: true,
                message: "Products fetched successfully",
                data: products
            });

        } catch (error) {

            console.log(`Server Error: ${error.message}`);

            res.status(500).json({
                success: false,
                message: "Internal Server Error"
            });
        }
    }
    // GET SINGLE PRODUCT BY ID
       async getProductByID(req,res){
        try {
            const productID = req.params.id;
            const product = await productModel.findById(productID);
            if(!product){
                return res.status(401).json({
                    success:false,
                    message:"Product not found"
                })
            }
            return res.status(201).json({
                success:true,
                message:"User Found",
                data:product
            })
        } catch (error) {
            console.log(`Server Error: ${error.message}`);

            res.status(500).json({
                success: false,
                message: "Internal Server Error"
            });
        }
       }

    //    UPDATE PRODUCT
    async updateProduct(req,res){
        try {
            const productID = req.params.id;
            const product = await productModel.findById(productID);
            if(!product){
                return res.status(401).json({
                    success:false,
                    message:"Product not found"
                })
            }
            const {name, category, price, image, description, sizes} = req.body;

            if (!name) {
             return res.status(400).json({
                success: false,
                message: "Product name is required"
             });
         }

            if (!category) {
             return res.status(400).json({
                success: false,
                message: "Category is required"
             });
         }

            if (!price) {
             return res.status(400).json({
                 success: false,
                message: "Price is required"
            });
         }

            if (!image) {
              return res.status(400).json({
                success: false,
                message: "Product image is required"
            });
         }

            if (!description) {
              return res.status(400).json({
                success: false,
                message: "Description is required"
            });
         }

            if (!sizes || sizes.length === 0) {
             return res.status(400).json({
                success: false,
                message: "At least one size is required"
            });
         }
         
         const update = await productModel.findByIdAndUpdate(
            {_id: productID},
            {
                name,
                category,
                price,
                image,
                description,
                sizes,
            },
            
            { new: true }
        );
        return res.status(201).json({
            success:true,
            message:"Product Updated Successfully!",
            data: product
        })
        } catch (error) {
            console.log(`Server Error: ${error.message}`);

            res.status(500).json({
                success: false,
                message: "Internal Server Error"
            });
        }
    }

    // DELETE PRODUCT

    async deleteProduct(req,res){
        try {
            const productID = req.params.id;
            const product = await productModel.findByIdAndDelete({_id: productID})
            return res.status(201).json({
                success:true,
                message:"Product deleted successfully"
            })

        } catch (error) {
            console.log(`Server Error: ${error.message}`);

            res.status(500).json({
                success: false,
                message: "Internal Server Error"
            });
        }
    }
}



export default new productController();