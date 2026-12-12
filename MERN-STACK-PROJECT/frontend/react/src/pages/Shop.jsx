import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { getProducts } from "../api/product.js";

function Shop() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  useEffect(() => {
  if (categoryFromUrl) {
    setCategory(categoryFromUrl);
  }
}, [categoryFromUrl]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await getProducts());
      } catch (err) {
        console.error(err);
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "high") {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      <Header />

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-['PlayDisplay'] text-[#222222]">
            Shop
          </h1>

          <p className="mt-4 text-[#6B6B6B]">
            Discover our latest collection and find your perfect style.
          </p>
        </div>
      </section>

      <div className="bg-white border border-[#E5E0D8] rounded-xl p-5 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-[#6B6B6B]"></i>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-11 pr-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] transition"
            />
          </div>

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] bg-white text-[#222222]"
          >
            <option value="All">All Categories</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-3 border border-[#E5E0D8] rounded-lg outline-none focus:border-[#29443B] bg-white text-[#222222]"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <div>
            <h2 className="text-2xl font-semibold text-[#222222]">
              All Products
            </h2>

            <p className="text-sm text-[#6B6B6B] mt-1">
              {products.length} products
            </p>
          </div>

          <select className="px-4 py-3 bg-white border border-[#E5E0D8] rounded-lg text-[#222222] outline-none focus:border-[#29443B]">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center py-20 text-[#6B6B6B]">
            Loading products...
          </p>
        ) : error ? (
          <p className="text-center py-20 text-red-600">{error}</p>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-4xl text-[#29443B]">
              <i className="fa-solid fa-box-open"></i>
            </div>

            <h2 className="mt-5 text-2xl font-['PlayDisplay'] text-[#222222]">
              No Products Found
            </h2>

            <p className="mt-2 text-[#6B6B6B]">
              Try changing your search or category.
            </p>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default Shop;