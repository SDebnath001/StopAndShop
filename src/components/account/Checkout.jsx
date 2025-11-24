import { useState } from "react";
import Navbar from "../Navbar/Navbar";
import "./Checkout.css";
import jsPDF from "jspdf";
import { useCheckoutStore } from "../zustand/CheckoutStore";
import { useOrderStore } from "../zustand/OrderStore";

function Checkout() {
  const { checkoutItems, clearCheckout } = useCheckoutStore();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [showBill, setShowBill] = useState(false);

  const calculateTotal = (price) => {
    const numericPrice = Number(price) || 0;
    const delivery = 60;
    const total = delivery + numericPrice;
    return { numericPrice, delivery, total };
  };

  const grandTotal = checkoutItems.reduce((sum, item) => {
    const { total } = calculateTotal(item.Price);
    return sum + total;
  }, 0);
  
  const { addOrder } = useOrderStore();
  const handleConfirmBuy = () => {
    addOrder(checkoutItems);

    if (!paymentMethod) {
      alert("Please select a payment method before confirming purchase.");
      return;
    }
    setShowBill(true);
    alert("Check your checkout bill! Scroll down.");
  };

  const handlePaymentMethod = (e) => {
    setPaymentMethod(e.target.value);
  };

  // I have No idea how it works, whole thing was from chatGPT :) Anyways willing to learn! always!
  const handleDownload = () => {
    if (checkoutItems.length === 0) {
      alert("No items found to generate a bill.");
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // --- HEADER ---
    const addHeader = () => {
      doc.setFontSize(18);
      doc.text("Shop & Stop Electronics", pageWidth / 2, 20, { align: "center" });

      doc.setFontSize(12);
      doc.text("ABCD Road, XYZ Lane Road, West Bengal - 741302", pageWidth / 2, 28, { align: "center" });
      doc.text("Email: shopstop@store.com | Phone: +91 91705 13240", pageWidth / 2, 34, { align: "center" });
      doc.line(15, 38, pageWidth - 15, 38);
    };

    // --- FOOTER ---
    const addFooter = (yPos) => {
      doc.setFontSize(10);
      doc.text(
        "Thank you for shopping with Shop & Stop !",
        pageWidth / 2,
        yPos + 10,
        { align: "center" }
      );
      doc.text("Visit Again!", pageWidth / 2, yPos + 16, { align: "center" });
    };

    addHeader();

    // --- TITLE & CUSTOMER INFO ---
    let y = 50;
    doc.setFontSize(16);
    doc.text("INVOICE / BILL SUMMARY", pageWidth / 2, y, { align: "center" });
    doc.line(15, y + 2, pageWidth - 15, y + 2);

    y += 12;
    doc.setFontSize(12);
    doc.text("Customer Name: Customer Name", 15, y);
    y += 8;
    doc.text("Delivery Address:", 15, y);
    y += 6;
    doc.text("ACB Lane 01, XYZ Road bus Stop, West Bengal, 710529", 15, y);
    y += 8;
    doc.text(`Payment Method: ${paymentMethod || "Not Selected"}`, 15, y);
    y += 8;
    doc.line(15, y, pageWidth - 15, y);

    // --- TABLE HEADER ---
    y += 8;
    doc.setFontSize(12);
    doc.text("Product", 15, y);
    doc.text("Price", 110, y);
    doc.text("Delivery", 145, y);
    doc.text("Total", 175, y);
    doc.line(15, y + 2, pageWidth - 15, y + 2);

    y += 10;

    // --- ITEMS ---
    checkoutItems.forEach((item, index) => {
      const { numericPrice, delivery, total } = calculateTotal(item.Price);

      // Check for page overflow
      if (y > pageHeight - 30) {
        addFooter(y - 10);
        doc.addPage();
        addHeader();
        y = 50;
      }

      // Draw each item
      const productLines = doc.splitTextToSize(item.Product, 85); // Wrap product name if too long
      doc.text(productLines, 15, y);
      doc.text(`${numericPrice.toFixed(2)}`, 110, y);
      doc.text(`${delivery}`, 145, y);
      doc.text(`${total.toFixed(2)}`, 175, y);

      y += productLines.length * 6 + 4; // move down depending on wrapped lines
    });

    // --- FINAL TOTAL ---
    if (y > pageHeight - 30) {
      addFooter(y - 10);
      doc.addPage();
      addHeader();
      y = 50;
    }

    doc.line(15, y, pageWidth - 15, y);
    y += 10;

    doc.setFontSize(13);
    doc.text(`Grand Total: ₹${grandTotal.toFixed(2)}`, 135, y);

    // --- FOOTER ---
    addFooter(y);

    // SAVE FILE
    doc.save("Checkout_Invoice.pdf");
  };

  return (
    <div>
      <Navbar />
      <div className="heading">
        <h2>Checkout Section</h2>
      </div>

      <div className="container-buy">
        <div className="location">
          <div className="user-name">
            Delivering to: <span>Customer Name</span>
          </div>
          <div className="user-address">
            Tulshidanga, Heamatpore more bus stop, 713519, West Bengal
          </div>
        </div>
        <div>
          <button className="location-btn">Change Location</button>
        </div>
      </div>

      <div className="container-payment">
        <h2>Payment Methods</h2>

        <div className="pay">
          <input
            type="radio"
            name="payment-method"
            id="UPI"
            value="UPI"
            checked={paymentMethod === "UPI"}
            onChange={handlePaymentMethod} />
          <label htmlFor="UPI"> UPI</label>
        </div>

        <div className="pay">
          <input
            type="radio"
            name="payment-method"
            id="NetBanking"
            value="Net Banking"
            checked={paymentMethod === "Net Banking"}
            onChange={handlePaymentMethod} />
          <label htmlFor="NetBanking"> Net Banking</label>
        </div>

        <div className="pay">
          <input
            type="radio"
            name="payment-method"
            id="Cards"
            value="Credit/Debit Card"
            checked={paymentMethod === "Credit/Debit Card"}
            onChange={handlePaymentMethod} />
          <label htmlFor="Cards"> Credit/Debit Card</label>
        </div>

        <div className="pay">
          <input
            type="radio"
            name="payment-method"
            id="COD"
            value="Cash on Delivery"
            checked={paymentMethod === "Cash on Delivery"}
            onChange={handlePaymentMethod} />
          <label htmlFor="COD"> Cash on Delivery (COD)</label>
        </div>
      </div>

      <div className="buy-item">
        <h2>Item Review</h2>
        <div className="item-review">
          {checkoutItems.length === 0 ? (
            <p>No items added for checkout.</p>
          ) : (
            checkoutItems.map((item, index) => {
              const price = item?.Price ? Number(item.Price) : "No price added";
              const { delivery, total } = calculateTotal(price);

              return (
                <div key={item._id || index} className="checkout-item-card">
                  <div className="item-img">
                    <img src={item.Image} alt={item.Product} />
                  </div>
                  <div className="item-details">
                    <div className="item-name">{item.Product}</div>
                    <div className="item-price">
                      <h5>Price Overview:</h5>
                      <div>
                        MRP: <span>₹{price}</span>
                      </div>
                      <div>
                        Delivery Charge: <span>₹{delivery}</span>
                      </div>
                      <div className="total-price">
                        Total: <span>₹{total}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {checkoutItems.length > 0 && (
          <div className="checkout-summary">
            <h3>Final Total for All Items</h3>
            <div className="grand-total">₹{grandTotal}</div>
            <div className="buy-btns">
              <div>
                <button onClick={clearCheckout} className="clear-checkout-btn">
                  Clear Checkout
                </button>
              </div>
              <div>
                <button className="confirm-buy-btn" onClick={handleConfirmBuy}>
                  Confirm Buy
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showBill && (
        <div className="checkout-bill fade-in">
          <div id="bill">
            <h1>Payment Checkout Summary</h1>
            <div className="bill-product-details">
              <div className="product-dt">
                <dt>Products Details: </dt>
                <div style={{ marginTop: "1em" }}>
                  {checkoutItems.map((item, index) => {
                    const price = Number(item.Price) || 0;

                    return (
                      <div key={item._id || index} className="product-dd">
                        <dd>Product Name: {item.Product}</dd>
                        <dd>Price: {price}</dd>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="delivery">
                <div className="bill-delivery">
                  <dt>Delivery Location:</dt>
                  <dd>
                    ABCD Lane, XYZ Road Landmark, Location Name, State Name,
                    713519.
                  </dd>
                </div>
                <div className="bill-seller">
                  <dt>Seller:</dt>
                  <dd>
                    Shop & Stop Electronics, ABC Road 001, XYZ Block, 741302.
                  </dd>
                </div>
              </div>
              <div className="bill-total">
                <dt>Total Billing Amount:</dt>
                <dd>
                  ₹{grandTotal} ({paymentMethod})
                </dd>
              </div>
              <div style={{ textAlign: "center" }}>
                <button className="download-bill-btn" onClick={handleDownload}>
                  Download Bill
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;
