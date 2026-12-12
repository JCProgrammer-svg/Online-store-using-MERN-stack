import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{required:true , type:String},
    email:{required:true , type:String , unique:true , lowercase:true},
    password:{required:true , type:String }    
})

const userModel = mongoose.model("users",userSchema);

export default userModel;