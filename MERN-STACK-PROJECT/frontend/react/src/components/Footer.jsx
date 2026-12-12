function Footer() {
    return (
        <footer className="bg-[#29443B] text-white">
            <div className="max-w-7xl mx-auto px-8 py-16">
                <div className="grid grid-cols-4 gap-10">
                    <div>
                        <h2 className="text-2xl font-[PlayDisplay] ">
                            LUSTRA
                        </h2>

                        <p className="mt-4 text-sm text-gray-300 leading-6">
                            Timeless fashion designed for your everyday style.
                            Discover quality clothing made to elevate your wardrobe.
                        </p>

                        <div className="flex gap-4 mt-6">
                            <i className="fa-brands fa-facebook-f cursor-pointer hover:text-[#C8A96B]" transition></i>
                            <i className="fa-brands fa-instagram cursor-pointer hover:text-[#C8A96B] transition"></i>
                            <i className="fa-brands fa-twitter cursor-pointer hover:text-[#C8A96B] transition"></i>
                            <i className="fa-brands fa-youtube cursor-pointer hover:text-[#C8A96B] transition"></i>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold">
                            Quick Links
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm text-gray-300">

                            <li className="hover:text-white cursor-pointer transition">
                                Home
                            </li>

                            <li className="hover:text-white cursor-pointer transition">
                                Shop
                            </li>

                            <li className="hover:text-white cursor-pointer transition">
                                Categories
                            </li>

                            <li className="text-white cursor-pointer transition">
                                Contact
                            </li>

                        </ul>

                    </div>

                    <div>
                        <h3 className="text-lg font-semibold">
                            Customer Services
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm text-gray-300">

                            <li className="hover:text-white cursor-pointer transition">
                                Shipping & Delivery
                            </li>

                            <li className="hover:text-white cursor-pointer transition">
                                Return & Exchange
                            </li>

                            <li className="hover:text-white cursor-pointer transition">
                                Privacy & Policy
                            </li>

                            <li className="hover:text-white cursor-pointer transition">
                                Terms & Condition
                            </li>

                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold">
                            Contact
                        </h3>

                        <div className="mt-5 space-y-3 text-sm text-gray-300">
                            <p>
                                <i className="fa-solid fa-location-dot mr-3"></i>
                                Karachi,Pakistan
                            </p>

                            <p>
                                <i className="fa-solid fa-envelope mr-3"></i>
                                support@lustra.com
                            </p>

                            <p>
                                <i className="fa-solid fa-phone mr-3"></i>
                                +92 300 1234567
                            </p>

                        </div>
                    </div>

                </div>

                <div className="border-t border-white/20 mt-12 pt-6 text-center">
                    <p className="text-sm text-gray-300">
                        © 2026 LUSTRA. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
