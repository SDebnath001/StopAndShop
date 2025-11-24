import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar2 from "../Navbar/Navbar2";
import Categorybar from "../Navbar/Categorybar";
import { categoryFields } from "../zustand/CategoryField";
import { useCartStore } from "../zustand/CartStore";
import { useWishlistStore } from "../zustand/WishlistStore";
import "./Products.css";

const ItemDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const [selectedImage, setSelectedImage] = useState("");
  const API_URL = import.meta.env.PROD
  ? "https://stopandshopecom.onrender.com/api"
  : "http://localhost:5000/api";
  
  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await axios.get(`${API_URL}/products/id/${id}`);
        console.log("Fetched product:", response.data);
        setProduct(response.data);
        setSelectedImage(response.data.Images?.[0] || response.data.Image);
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    }
    fetchProduct();
  }, [id]);
  
  const addToCart = useCartStore((state)=> state.addToCart)
  const addToWishlist = useWishlistStore((state)=> state.addToWishlist)
  
  if (!product) {
    return (
      <div>
        <Navbar2 />
        <Categorybar />
        <p style={{ textAlign: "center", margin: "6em 0em", fontSize: "2em" }}>
          Loading product details...
        </p>
      </div>
    );
  }

  const categoryKey = product.Category?.toLowerCase();
  const fieldsToShow = categoryFields[categoryKey] || [];
  const images = product.Images && product.Images.length > 0 ? product.Images : [product.Image]; // fallback to single image
  
  return (
    <div>
      <Navbar2 />
      <Categorybar />
      <div className="product-details">
        <div className="product-container">
        <div className="details-left">
            <div className="thumbnail-list">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className={`thumbnail ${img === selectedImage ? "active-thumb" : ""}`}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
            <div className="details-img">
              <img src={selectedImage || images[0]} alt={product.Product} />
            </div>
        </div>
          <div className="details-info">
            <div>
              <h1>{product.Product}</h1>
              <br />
              <h3>Brand: {product.Brand}</h3>
            </div>
            <div className="product-details-content">
              <label htmlFor="Product-Description">
                Product Specifications:{" "}
              </label>
              <p>{product.Description}</p>
            </div>
            <div className="product-specs">
              {fieldsToShow.length > 0 ? (
                fieldsToShow.map((field) => (
                  <p key={field.key} style={{ margin: "0.8em 0em" }}>
                    <strong>{field.label}:</strong> {product[field.key] || "—"}
                  </p>
                ))
              ) : (
                <p style={{ fontStyle: "italic" }}>
                  No extra specifications available for this category.
                </p>
              )}
            </div>

            <div>
              <span>Ratings & Reviews: ⭐ {product.Ratings.toFixed(1)} </span>{" "}
              <span> ( {Math.ceil(Math.random() * 10000)} )</span>
            </div>
            <div className="price-chart">
              <h2>Price: ₹{product.Price}</h2>
              <p>
                MRP: <span>${Math.round(product.Price * 1.2)}</span>
              </p>
            </div>
            <div className="past-orders">
              <span style={{ fontWeight: "bolder", color: "black" }}>
                {Math.floor(Math.random() * 5)}k
              </span>{" "}
              bought in past month
            </div>
            <div className="free-deli">
              Free Delivery by {Math.ceil(Math.random() * 30)}th{" "}
              {months[Math.floor(Math.random() * months.length)]}.
            </div>
            <div className="details-btns">
              <button className="cart-btn" onClick={()=> addToCart(product)}>Add to Cart</button>
              <button className="wishlist-btn" onClick={()=> addToWishlist(product)}>Wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
