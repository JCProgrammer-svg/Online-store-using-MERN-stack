import { useState, useEffect } from "react";
import Header from "../components/Header";
import Button from "../components/Button";
import CategoryCard from "../components/CategoryCard.jsx";
import ProductCard from "../components/ProductCard.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import NewsLetter from "../components/NewsLetter.jsx";
import Footer from "../components/Footer";
import { getProducts } from "../api/product";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await getProducts());
      } catch (err) {
        console.error(err);
        setError("Could not load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // First 4 = Featured, next 4 = New Arrivals
  // (later you can add an isFeatured / isNewArrival field to your model)
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  const categories = [
    { id: 1, name: "Men", image: "public/men.jpg" },
    { id: 2, name: "Women", image: "public/women.jpg" },
    { id: 3, name: "Kids", image: "public/kids.png" },
    { id: 4, name: "New Arrivals", image: "public/new-arrivals.jpg" },
  ];

  const features = [
    {
      id: 1,
      icon: "fa-shirt",
      title: "Quality Products",
      description: "Carefully selected pieces made with quality materials.",
    },
    {
      id: 2,
      icon: "fa-rotate-left",
      title: "Easy Return",
      description: "Shop with confidence with our hassle-free return policy.",
    },
    {
      id: 3,
      icon: "fa-truck-fast",
      title: "Fast Delivery",
      description: "Get your favorite styles delivered quickly to your doorstep.",
    },
    {
      id: 4,
      icon: "fa-lock",
      title: "Secure Payment",
      description: "Your payment information is protected with secure checkout.",
    },
  ];

  const renderProducts = (list) => {
    if (loading) {
      return <p className="text-center text-[#6B6B6B]">Loading products...</p>;
    }

    if (error) {
      return <p className="text-center text-red-600">{error}</p>;
    }

    return (
      <div className="grid grid-cols-4 gap-6">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-[#FAFAF8]">
      <Header />

      <section className="max-w-7xl mx-auto min-h-[600px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 bg-[#F8F6F1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-6">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[#222222] font-['PlayDisplay'] tracking-wide">
              Elevate Your
              <span className="block text-5xl sm:text-6xl lg:text-7xl my-2 text-[#29443B]">
                Everyday Style
              </span>
            </h1>

            <p className="mt-6 sm:mt-8 text-base sm:text-lg text-[#6B6B6B] max-w-md mx-auto lg:mx-0">
              Discover timeless pieces designed to make every day effortlessly
              stylish.
            </p>

            <Button className="text-white font-['PlayDisplay'] my-6">
              Shop Now
            </Button>
          </div>

          <div className="flex items-end justify-center gap-2 sm:gap-6">
            <img
              src="HERO-IMAGE.png"
              alt="Fashion"
              className="w-1/2 max-w-[280px] object-contain"
            />
            <img
              src="GREEN-HERO-2.png"
              alt="Fashion"
              className="w-1/3 max-w-[200px] object-contain mt-10 sm:mt-16"
            />
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-8 py-15">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-['PlayDisplay'] text-[#222222]">
            Shop by Category
          </h2>
          <p className="mt-3 text-[#6B6B6B]">
            Find the perfect style for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              className="font-[PlayDisplay]"
            />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-['PlayDisplay'] text-[#222222]">
            Featured Products
          </h2>
          <p className="mt-3 text-[#6B6B6B]">Discover our most loved pieces.</p>
        </div>

        {renderProducts(featuredProducts)}
      </section>

      {/* New Season Banner */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="bg-[#29443B] rounded-2xl px-12 py-16 items-center">
          <h2 className="text-4xl font-['PlayDiplay'] text-white">
            NEW SEASON COLLECTION
          </h2>
          <p className=" mt-4 text-lg text-[#E5E0D8]">
            Discover your next favorite look.
          </p>
          <Button className="mt-8 bg-white text-[#29443B] font-[PlayDisplay] hover:bg-[#F8F6F1]">
            Shop Collection
          </Button>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-[PlayDisplay] text-4xl text-[#222222]">
              New Arrivals
            </h2>
            <p className="mt-3 text-[#6B6B6B]">
              Fresh styles just added to our collection.
            </p>
          </div>

          <Button className="text-white font-[PlayDisplay] font-medium hover:underline">
            View All →
          </Button>
        </div>

        {renderProducts(newArrivals)}
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-[PlayDisplay] text-[#222222]">
              Why Choose Us
            </h2>

            <p className="mt-3 text-[#6B6B6B]">
              Everything you need for a better shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {features.map((feature) => (
              <WhyChooseUs key={feature.icon} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <NewsLetter />

      <Footer />
    </div>
  );
}

export default Home;