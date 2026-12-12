import { BrowserRouter , Routes , Route } from "react-router-dom"
import { CartProvider } from "./context/CartContext"
import { WishlistProvider } from "./context/WishlistContext.jsx"
import { Toaster } from "react-hot-toast"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Shop from "./pages/Shop"
import ProductDetail from "./pages/ProductDetail"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import OrderSuccess from "./pages/OrderSuccess"
import Contact from "./pages/Contact"
import Wishlist from "./pages/Wishlist.jsx"
import Categories from "./pages/Categories.jsx"
import Orders from "./pages/Order.jsx"

function App(){
  return (
    <>
    <Toaster position="top-right" />
    <WishlistProvider>
    <CartProvider>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetail />}/>
      <Route path="/cart" element={<Cart />}/>
      <Route path="/checkout" element={<Checkout />}/>
      <Route path="/order-success" element={<OrderSuccess />}/>
      <Route path="/contact" element={<Contact />}/>
      <Route path="/wishlist" element={<Wishlist />}/>
      <Route path="/categories" element={<Categories />}/>
      <Route path="/orders" element={<Orders />}/>
    </Routes>
    
    </BrowserRouter>
      </CartProvider>
      </WishlistProvider>
    </>
  )
}

export default App
