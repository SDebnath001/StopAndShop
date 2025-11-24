import Navbar from "../Navbar/Navbar";
import "./Wishlist.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useWishlistStore } from "../zustand/WishlistStore";
import { useCartStore } from "../zustand/CartStore";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const { WishlistItems, removeFromWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  return (
    <div>
      <Navbar />
      <div className="wishlist-card container">
        <h1>Your Wishlist</h1>
        {WishlistItems.length === 0 ? (
          <p>No items in your Wishlist...</p>
        ) : (
          <div className="list-card">
            {WishlistItems.map((item) => (
              <div key={item._id} className="list-card-head">
                <div className="list-img-area">
                  <Link to={`/itemDetails/${item._id}`}>
                    <img
                      src={item.Image}
                      alt={item.Product}
                      className="list-img"
                    />
                  </Link>
                </div>
                <div className="wishlist-details-area">
                  <h3>
                    <Link to={`/itemDetails/${item._id}`}>{item.Product}</Link>
                  </h3>
                  <div style={{ color: "green" }}>Verified Purchase</div>
                  <div>
                    <span className="price">${item.Price}</span>{" "}
                    <span>(In Stock)</span>
                    <br />
                    <span>
                      MRP:{" "}
                      <span className="mrp">
                        ₹{Math.round(item.Price * 1.2)}
                      </span>
                    </span>
                  </div>
                  <div className="bought">
                    {Math.ceil(Math.random() * 3)}k bought in past month
                  </div>
                  <div className="wishlist-btns">
                    <button
                      type="button"
                      className="del-btn"
                      onClick={() => removeFromWishlist(item._id)}
                    >
                      Delete Item
                    </button>
                    <button
                      type="button"
                      className="cart-btn"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
