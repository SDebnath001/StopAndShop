import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../apis/products";
import Navbar2 from "../Navbar/Navbar2";
import Categorybar from "../Navbar/Categorybar";
import "./Products.css";
import Cards from "../grids/Cards";

const Jewelry = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getProductsByCategory("jewelry");
      setProducts(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <Navbar2 />
      <Categorybar />
      <div className="product-area">
        <div className="sidebar">
          <div>
            <h5>Brands</h5>
            <ul>
              <li>
                <input type="checkbox" name="brand" id="" />
                &nbsp;Samsung
              </li>
            </ul>
          </div>
          <div style={{ marginTop: "2em" }}>
            <h5>Quality</h5>
            <ul>
              <li>
                <input type="checkbox" name="quality" id="" />
                &nbsp;Best quality
              </li>
              <li>
                <input type="checkbox" name="quality" id="" />
                &nbsp;Best quality
              </li>
            </ul>
          </div>
        </div>
        <div className="product-card">
          <div>
            {products.length === 0 ? <p>NO PRODUCTS FOUND</p> : products.map((item)=> { return <Cards key={item._id} product={item}/> })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jewelry;