import userModel from "../models/userModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class userController {
    // CREATE USER
    async createUser(req,res){
        try {
            const {name,email,password} = req.body
            if(!name){
                return res.status(400).json({
                    success:false,
                    message:"Name is required"
                })
            }
            if(!email){
                return res.status(400).json({
                    success:false,
                    message:"Email is required"
                })
            }
            if(!password){
                return res.status(400).json({
                    success:false,
                    message:"Password is required"
                })
            }

            const hashedPassword = await bcrypt.hash(password,10);
            const create = await userModel.create({
                name,
                email,
                password: hashedPassword
            })
            res.status(201).json({
                status:true,
                message:"User added successfully",
                data: {
                    id:create.id,
                    name:create.name,
                    email:create.email
                }

            })
        } catch (error) {
            console.log(`Server Error:${error.message}`);
            res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
            
        }
    }

    // LOGIN USER

    async loginUser(req,res){
        try {
            const {email, password} = req.body
            if (!email){
                return res.status(401).json({
                    success:false,
                    message:"Email is required"
                })
            }
            if (!password){
                return res.status(401).json({
                    success:false,
                    message:"Password is required"
                })
            }
            const user = await userModel.findOne({email});

            if(!user){
                return res.status(404).json({
                    success:false,
                    message:"User not found"
                })
            }

            const isPasswordCorrect = await bcrypt.compare(password,user.password);
            if (!isPasswordCorrect){
                return res.status(401).json({
                success:false,
                message:"Invalid Credentials"
                })
            }

            const token = jwt.sign(
                {
                    id:user.id,
                    email:user.email
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1d"
                }
            );
            return res.status(201).json({
                success:true,
                message:"Login Successful",
                token: token,
                data:{
                    id:user._id,
                    name:user.name,
                    email:user.email
                }
            })

        } catch (error) {
            console.log(`Server Error:${error.message}`);
            res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
        }
    }

    // GET USER 
    async getUser(req,res){
        try {
            const users = await userModel.find().sort({_id: -1})
            if (users.length > 0) {
            return res.status(201).json({
               suceess:true,
               message:"Users fetched",
               data: users
            })
            }
            return res.status(404).json({
                success:false,
                message:"User Not Found"
            })
        } catch (error) {
            console.log(`Server Error:${error.message}`);
            return res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
        }
    }

    // GET SINGLE USER BY ID
    async getUserById(req,res){
        try {
            const userId = req.params.id;
            const user = await userModel.findById(userId);
            if(!user){
                return res.status(401).json({
                    success:false,
                    message:"User not found"
                })
            }
            return res.status(201).json({
                success:true,
                message:"User Found",
                data:user
            })
        } catch (error) {
            console.log(`Server Error:${error.message}`);
            return res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
        }
    }

    // UPDATE USER 
    async updateUser(req,res){
        try {
            const userId = req.params.id;
            const user = await userModel.findById(userId)
            if (!user){
                return res.status(401).json({
                    success:false,
                    message:"User not found"
                })
            }
            const {name,email,password} = req.body
            if(!name){
                return res.status(400).json({
                    success:false,
                    message:"Name is required"
                })
            }
            if(!email){
                return res.status(400).json({
                    success:false,
                    message:"Email is required"
                })
            }
            if(!password){
                return res.status(400).json({
                    success:false,
                    message:"Password is required"
                })
            }

            const update = await userModel.findByIdAndUpdate(
                {_id: userId},
                
                {
                name,
                email,
                password,
               }
            );
            return res.status(201).json({
                success:true,
                message:"User Updated Successfully",
                data:user
            })


        } catch (error) {
            console.log(`Server Error:${error.message}`);
            return res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
        }
    }

    // DELETE USER 
    async deleterUser(req,res){
        try {
            const userId = req.params.id;
            await userModel.findByIdAndDelete({_id: userId}); 
            return res.status(201).json({
                success:true,
                message:"User deleted successfully"
            })

        } catch (error) {
            console.log(`Server Error:${error.message}`);
            return res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
        }
    }
}

export default new userController();