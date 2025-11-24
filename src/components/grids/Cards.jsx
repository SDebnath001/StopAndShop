import "./Card.css";
import { useCartStore } from "../zustand/CartStore";
import { useWishlistStore } from "../zustand/WishlistStore";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";

const Cards = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const addToWishlist = useWishlistStore((state) => state.addToWishlist);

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
  const [selectedImage] = useState("");
  const images = product.Images && product.Images.length > 0 ? product.Images : [product.Image]; 
  // Idea from chatGPT also :)
  const randomReviews = useMemo(() => Math.ceil(Math.random() * 10000), []);
  const randomBought = useMemo(() => Math.floor(Math.random() * 5), []);

  const randomDelivery = useMemo(() => {
    const date = Math.ceil(Math.random() * 30);
    const month = months[Math.floor(Math.random() * months.length)];
    return `${date} ${month}`;
  }, []);

  return (
    <div className="card">
      <Link to={`/itemDetails/${product._id}`}>
        <div className="card-desc">
          <div className="products-img">
            <img
              src={selectedImage || images[0]}
              alt={product.Product}
              className="card-image"
            />
          </div>
          <div className="card-body">
            <h1>{product.Product}</h1>
            <div>
              <span>Ratings & Reviews: ⭐ {product.Ratings.toFixed(1)} </span>{" "}
              <span> ( {randomReviews} )</span>
            </div>
            <div className="price-tag">
              Price: <span>₹{product.Price}</span> MRP:{" "}
              <span className="mrp">${Math.round(product.Price * 1.2)}</span>
            </div>
            <div className="past-orders">
              <span style={{ fontWeight: "bolder", color: "black" }}>
                {randomBought}k
              </span>{" "}
              bought in past month
            </div>
            <div className="free-deli">
              Free Delivery by {randomDelivery}th{" "}
              {months[Math.floor(Math.random() * months.length)]}.
            </div>
            <div className="card-footer">
              <button className="cart-btn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
              <button
                className="wishlist-btn"
                onClick={() => addToWishlist(product)}
              >
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Cards;
