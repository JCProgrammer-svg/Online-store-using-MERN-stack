import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext.jsx";
import Button from "./Button.jsx"


function ProductCard({product}) {
    const { toggleWishlist, isInWishlist } = useWishlist();
    return(
        
       <div className="bg-white rounded-xl overflow-hidden border border-[#E5E0D8] group">
        <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden">
            <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-80 object-cover group-hover:scale-105 transition duration-500" 
            />

            <button
            onClick={() => toggleWishlist(product)}
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-105 transition">
                <i className={`fa-solid fa-heart ${
                    isInWishlist(product.id)
                    ? "text-red-500"
                    : "text-[#6B6B6B]"
                }`}
                ></i>
                </button>
        </div>
        </Link>

        <div className="p-5">
            <Link to={`/product/${product.id}`}>
            <h3 className="text-lg font-semibold text-[#222222]">
                {product.name}
            </h3>
            </Link>

            <p className="text-sm text-[#6B6B6B] mt-1">
                {product.category}
            </p>

            <div className="flex items-center justify-between mt-4">
                <p className="text-lg font-bold text-[#29443B]">
                    Rs. {Number(product.price).toLocaleString()}
                </p>
                <Button className="text-white font-['PlayDisplay']">
                    Add to Cart
                </Button>
            </div>
        </div>


       </div>
       
    )

}

export default ProductCard;
