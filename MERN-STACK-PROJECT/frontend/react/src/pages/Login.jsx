import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";


function Login (){

    const [formData, setFormData] = useState ({
        email:"",
        password:""
    });

    const handleSubmit = async (e)=>{
        e.preventDefault();

        try {
            const response = await axios.post(
            "http://localhost:5000/api/login",
            {
                email: formData.email,
                password: formData.password
            }
        )

        console.log(response.data);

        localStorage.setItem("token",response.data.token);

        toast.success("Login Successful!");

        setFormData({
            email: "",
            password: ""
        });
        
        } catch (error) {
            console.error("Login Error", error);

            if (error.response){
                toast.error(
                    error.response.data?.message || "Login failed")
            } else {
                toast.error("Unable to connect to server");               
            }
        }
    }



    return(
        <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6 py-12">
            
            <div className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-lg grid md:grid-cols-2">

                <div className="hidden md:flex relative bg-[#29443B] items-center justify-center p-12">

                    <div className="relative z-10 text-white items-center">
                        <h1 className="text-5xl font-[PlayDisplay]">
                          LUSTRA
                        </h1>

                        <p className="mt-5 text-lg text-gray-200 max-w-sm mx-auto leading-7">
                            Timeless fashion for every occasion.
                            Discover pieces that define your style.
                        </p>

                    </div>

                </div>

                <div className="p-8 sm:p-12 md:p-14">

                    <div className="mb-8">

                        <h2 className="text-3xl font-[PlayDisplay] text-[#222222]">
                            Welcome Back
                        </h2>

                        <p className="mt-2 text-sm text-[#6B6B6B]">
                            Login to continue shopping with us.
                        </p>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label 
                            htmlFor="email"
                            className="block text-sm font-medium text-[#222222] mb-2"
                            >
                                Email Address
                            </label>

                            <input 
                            id="email"
                            type="email"
                            placeholder="Enter Your Email"
                            value={formData.email}
                            onChange={(e)=>
                                setFormData({
                                    ...formData,
                                    email: e.target.value
                                })
                            }
                            className="w-full px-4 py-3 rounded-lg border border-[#E5E0D8] text-[#222222] focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                             />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label 
                                htmlFor="password"
                                className="text-sm font-medium text-[#222222]">
                                    Password
                                </label>

                                <a 
                                href="#"
                                className="text-sm text-[#29443B] hover:outline">
                                    Forgot Password?
                                </a>

                            </div>

                            <input 
                            id="password"
                            type="password"
                            placeholder="Enter Your Password"
                            value={formData.password}
                            onChange={(e)=>
                                setFormData({
                                    ...formData,
                                    password:e.target.value
                                })
                            }
                            className="w-full px-4 py-3 rounded-lg border border-[#E5E0D8] text-[#222222] outline-none focus:border-[#29443B] focus: ring-1 focus:ring-[#29443B] transition" />
                        </div>

                        <div className="flex items-center gap-2">
                            <input 
                            id="remember"                            
                            type="checkbox"
                            className="w-4 h-4 accent-[#29443B]" />

                            <label 
                            htmlFor="remember"
                            className="text-sm text-[#6B6B6B]">
                                Remember Me
                            </label>
                        </div>

                        <button
                        type="submit"
                        className="w-full py-3 bg-[#29443B] text-white rounded-lg font-medium hover:bg-[#1F352E] transition duration-300">
                            Login
                        </button>

                    </form>

                    <div className="flex items-center gap-4 my-7">
                        <div className="h-px bg-[#1F352E] flex-1"></div>
                        <span className="text-sm text-[#6B6B6B]">
                            OR
                        </span>
                        <div className="h-px bg-[#1F352E] flex-1"></div>
                    </div>

                    <button className="w-full border border-[#E5E0D8] text-[#222222] hover:bg-[#F8F6F1] flex items-center justify-center gap-3">
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5"/>
                        Continue with Google
                    </button>

                    <p className="text-center text-sm text-[#6B6B6B] mt-7">
                        Don't have an account?

                        <Link
                        to="/register"
                        className="ml-1 text-[#29443B] p-3 font-medium hover:underline">
              
                        Create Account
                        
                        </Link>
                    </p>

                </div> 

      </div>
    </div>
    );
}

export default Login;