import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast"

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check password confirmation
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {

            const response = await axios.post(
                "http://localhost:5000/api/create",
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                }
            );

            console.log(response.data);

            toast.success("Account created successfully!");

            // Clear form after successful registration
            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

        } catch (error) {

            console.error(error);

            if (error.response) {
                toast.error(error.response.data?.message || "Registration failed" )
            } else {
                toast.error("Unable to connect to server");
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-5xl rounded-2xl bg-white overflow-hidden shadow-lg grid md:grid-cols-2">

                {/* LEFT SIDE */}
                <div className="hidden md:flex relative bg-[#29443B] items-center justify-center p-12">

                    <div className="relative z-10 text-white text-center">

                        <h1 className="text-5xl font-[PlayDisplay]">
                            LUSTRA
                        </h1>

                        <p className="mt-5 text-lg text-gray-200 max-w-sm mx-auto leading-7">
                            Create your account and discover
                            timeless styles made for you.
                        </p>

                    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="p-8 sm:p-12 md:p-14">

                    <div className="mb-8">

                        <h2 className="text-3xl font-[PlayDisplay] text-[#222222]">
                            Create Account.
                        </h2>

                        <p className="mt-2 text-sm text-[#6B6B6B]">
                            Join LUSTRA and start your fashion journey.
                        </p>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* NAME */}
                        <div>

                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-[#222222] mb-2"
                            >
                                Full Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="Enter Your Full Name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        name: e.target.value
                                    })
                                }
                                className="w-full px-4 py-3 rounded-lg border border-[#E5E0D8] text-[#222222] outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                            />

                        </div>

                        {/* EMAIL */}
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
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        email: e.target.value
                                    })
                                }
                                className="w-full px-4 py-3 rounded-lg border border-[#E5E0D8] text-[#222222] outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                            />

                        </div>

                        {/* PASSWORD */}
                        <div>

                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-[#222222] mb-2"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                placeholder="Enter Your Password"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        password: e.target.value
                                    })
                                }
                                className="w-full px-4 py-3 rounded-lg border border-[#E5E0D8] text-[#222222] outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                            />

                        </div>

                        {/* CONFIRM PASSWORD */}
                        <div>

                            <label
                                htmlFor="confirmPassword"
                                className="block text-sm font-medium text-[#222222] mb-2"
                            >
                                Confirm Password
                            </label>

                            <input
                                id="confirmPassword"
                                type="password"
                                placeholder="Confirm Your Password"
                                value={formData.confirmPassword}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        confirmPassword: e.target.value
                                    })
                                }
                                className="w-full px-4 py-3 rounded-lg border border-[#E5E0D8] text-[#222222] outline-none focus:border-[#29443B] focus:ring-1 focus:ring-[#29443B] transition"
                            />

                        </div>

                        {/* TERMS */}
                        <div className="flex items-start gap-2">

                            <input
                                id="terms"
                                type="checkbox"
                                className="w-4 h-4 mt-1 accent-[#29443B]"
                            />

                            <label
                                htmlFor="terms"
                                className="text-sm text-[#6B6B6B]"
                            >
                                I agree to the{" "}

                                <span className="text-[#29443B] cursor-pointer hover:underline">
                                    Terms & Condition
                                </span>

                            </label>

                        </div>

                        {/* SUBMIT */}
                        <button
                            type="submit"
                            className="w-full py-3 text-white bg-[#29443B] rounded-lg font-medium hover:bg-[#1F352E] transition duration-300"
                        >
                            Create Account
                        </button>

                    </form>

                    {/* DIVIDER */}
                    <div className="flex items-center gap-4 my-7">

                        <div className="h-px bg-[#E5E0D8] flex-1"></div>

                        <span className="text-sm text-[#6B6B6B]">
                            OR
                        </span>

                        <div className="h-px bg-[#E5E0D8] flex-1"></div>

                    </div>

                    {/* GOOGLE */}
                    <button
                        className="w-full py-3 border border-[#E5E0D8] rounded-lg text-[#222222] hover:bg-[#F8F6F1] transition flex items-center justify-center gap-3"
                    >
                        <i className="fa-brands fa-google"></i>
                        Continue with Google
                    </button>

                    {/* LOGIN */}
                    <p className="text-center text-sm text-[#6B6B6B] mt-7">

                        Already have an account?

                        <Link
                            to="/login"
                            className="ml-1 text-[#29443B] font-medium hover:underline"
                        >
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;