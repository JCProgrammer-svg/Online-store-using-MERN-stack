import api from "./axios";

// MongoDB returns _id, but Cart, Wishlist and ProductCard use id
const normalize = (product) => ({ ...product, id: product._id });

export const getProducts = async () => {
  const res = await api.get("/products");
  return res.data.data.map(normalize);
};

export const getProductById = async (id) => {
  const res = await api.get(`/product/${id}`);
  return normalize(res.data.data);
};