import axios from "axios";

const API_URL = import.meta.env.PROD
  ? "https://stopandshopecom.onrender.com/api/products"
  : "http://localhost:5000/api/products";

export const getProductsByCategory = async (category) => {
  try {
    const response = await axios.get(`${API_URL}/category/${category}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};