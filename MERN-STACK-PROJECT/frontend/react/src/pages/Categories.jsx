import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Categories() {
    const categories = [
        {
            id: 1,
            name: "Men",
            description: "Refined essentials and timeless styles for every occasion.",
            image: "/men.jpg",
        },
        {
            id: 2,
            name: "Women",
            description: "Elegant pieces designed to elevate your everyday wardrobe.",
            image: "/women.jpg",
        },
        {
            id: 3,
            name: "Kids",
            description: "Comfortable and stylish looks made for little ones.",
            image: "/kids.png",
        },
        {
            id: 4,
            name: "New Arrivals",
            description: "Discover the latest styles and fresh additions to LUSTRA.",
            image: "/new-arrivals.jpg",
        },
    ];

    return (
        <div className="min-h-screen bg-[#FAFAF8]">

            <Header />

            {/* Hero Section */}
            <section className="bg-[#F8F6F1] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-sm tracking-[0.3em] uppercase text-[#6B6B6B] mb-4">
                        Explore LUSTRA
                    </p>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-['PlayDisplay'] text-[#222222]">
                        Shop by <span className="text-[#29443B]">Category</span>
                    </h1>

                    <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
                        Explore our carefully curated collections and find
                        timeless styles designed for every part of your wardrobe.
                    </p>

                </div>
            </section>


            {/* Categories */}
            <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="max-w-7xl mx-auto">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

                        {categories.map((category) => (
                            <div
                                key={category.id}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                            >

                                {/* Image */}
                                <div className="relative h-80 sm:h-96 lg:h-[420px] overflow-hidden">

                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition duration-300"></div>

                                    {/* Category Name */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                                        <h2 className="text-2xl sm:text-3xl font-['PlayDisplay'] text-white">
                                            {category.name}
                                        </h2>
                                    </div>

                                </div>


                                {/* Content */}
                                <div className="p-5 sm:p-6">

                                    <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                                        {category.description}
                                    </p>

                                    <Link
                                        to={`/shop?category=${encodeURIComponent(category.name)}`}
                                        className="inline-flex items-center gap-2 mt-5 text-[#29443B] font-medium hover:text-[#1F352E] transition"
                                    >
                                        Explore Collection

                                        <i className="fa-solid fa-arrow-right text-sm group-hover:translate-x-1 transition-transform"></i>
                                    </Link>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* Bottom CTA */}
            <section className="bg-[#29443B] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <div className="max-w-4xl mx-auto text-center">

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['PlayDisplay'] text-white">
                        Find Your Everyday Style
                    </h2>

                    <p className="mt-5 text-white/70 max-w-2xl mx-auto">
                        Discover timeless pieces made to complement your
                        personal style and make every day effortlessly stylish.
                    </p>

                    <Link
                        to="/shop"
                        className="inline-block mt-8 px-8 py-3 bg-white text-[#29443B] rounded-lg font-medium hover:bg-[#F8F6F1] transition"
                    >
                        Shop All Products
                    </Link>

                </div>
            </section>

            <Footer />

        </div>
    );
}

export default Categories;