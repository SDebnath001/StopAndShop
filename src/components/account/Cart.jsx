import Navbar from "../Navbar/Navbar";
import "./Cart.css";
import { useCartStore } from "../zustand/CartStore";
import { useWishlistStore } from "../zustand/WishlistStore";
import { Link, useNavigate } from "react-router-dom";
import { useCheckoutStore } from "../zustand/CheckoutStore";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useCartStore();
  const { addToWishlist } = useWishlistStore();
  const { setCheckoutItems } = useCheckoutStore();
  const navigate = useNavigate();
  
  const handleBuyNow = (item) => {
    setCheckoutItems([item]);
    navigate("/checkout");
  };

  const handleBuyAll = () => {
    setCheckoutItems(cartItems);
    navigate("/checkout");
  };

  return (
    <div>
      <Navbar />
      <div className="cart-card">
        <h1>Your Cart Items</h1>
        {cartItems.length === 0 ? (
          <p>No items in your cart...</p>
        ) : (
          <div className="cart-card-area">
            {cartItems.map((item) => (
              <div key={item._id} className="cart-item-card">
                <div>
                  <Link to={`/itemDetails/${item._id}`}>
                  <img
                    src={item.Image}
                    alt={item.Product}
                    className="cart-item-img"
                  />
                  </Link>
                </div>
                <h3>
                  <Link to={`/itemDetails/${item._id}`}>
                    {item.Product}
                  </Link>
                </h3>
                <div style={{ color: "green" }}>Verified Purchase</div>
                <div>
                  <span className="price">₹{item.Price}</span>{" "}
                  <span>(In Stock)</span>
                  <br />
                  <span>
                    MRP:{" "}
                    <span className="mrp">${Math.round(item.Price * 1.2)}</span>
                  </span>
                </div>
                <div className="bought">
                  {Math.ceil(Math.random() * 3)}k bought in past month
                </div>
                <div className="cart-btns">
                  <button
                    type="button"
                    className="del-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Delete Item
                  </button>
                  <button type="button" className="wish-btn" onClick={()=> addToWishlist(item)}>
                    Add to Wishlist
                  </button>
                </div>
                <div>
                  <button className="buy-btn" type="button" onClick={()=> handleBuyNow(item) }>
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="delBtn-place" >
        <button onClick={clearCart} className="del-btn">
          Clear Cart
        </button>
        <button className="Buyall" onClick={handleBuyAll}>
          Buy All
        </button>
      </div>
    </div>
  );
};

export default Cart;
