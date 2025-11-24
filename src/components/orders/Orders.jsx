import "./Orders.css";
import Navbar from "../Navbar/Navbar";
import { useOrderStore } from "../zustand/OrderStore";

const Orders = () => {

  const { orders } = useOrderStore();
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
  return (
    <div>
      <Navbar />
      <div className="container-acc">
        <h3>Your Orders</h3>
        <div className="acc-tabs">
          <div className="acc-filter">
            <h4>Filters</h4>
            <div className="filter-input">
              <ul>
                <li>
                  <input type="checkbox" name="Delivered" id="Delivered" />
                  &nbsp; Delivered
                </li>
                <li>
                  <input type="checkbox" name="Cancelled" id="Cancelled" />
                  &nbsp; Cancelled
                </li>
                <li>
                  <input type="checkbox" name="On the Way" id="OnTheWay" />
                  &nbsp; On The Way
                </li>
              </ul>
            </div>
          </div>
          <div className="acc-data">
            {orders.length === 0 ? (
              <p>No orders placed yet.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="list-card">
                  <div className="order-header">
                    <h4>Order Date: {order.date}</h4>
                    <p>
                      Status: <strong>{order.status}</strong>
                    </p>
                  </div>

                  {order.items.map((item, idx) => (
                    <div key={item._id || idx} className="list-card-head">
                      <div className="list-img-area">
                        <img
                          src={item.Image}
                          alt={item.Product}
                          className="list-img"
                        />
                      </div>
                      <div className="list-items">
                        <h4>{item.Product}</h4>
                        <div>
                          Brand:{" "}
                          <span style={{ fontWeight: "700" }}>
                            {item.Brand}
                          </span>
                        </div>
                        <div className="free-deli">
                          Estimated Delivery by {Math.ceil(Math.random() * 30)}
                          th {months[Math.floor(Math.random() * months.length)]}
                        </div>
                        <div>Price: ₹{item.Price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
