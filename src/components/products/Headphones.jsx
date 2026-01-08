import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../apis/products";
import Navbar2 from "../Navbar/Navbar2";
import Categorybar from "../Navbar/Categorybar";
import "./Products.css";
import Cards from "../grids/Cards";
import Sidebar from "./Sidebar";

const Headphones = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
      async function fetchData() {
        const data = await getProductsByCategory("headphones");
        setProducts(data);
      }
      fetchData();
  }, [])
  
  return (
    <div>
        <Navbar2/>
        <Categorybar/>
        <div className="product-area">
        <div className="sidebar">
          <Sidebar/>
        </div>
        <div className="product-card">
          {products.length === 0 ? <p>NO PRODUCTS FOUND</p> : products.map((item)=> { return <Cards key={item._id} product={item}/> })}
        </div>
      </div>
    </div>
  )
}

export default Headphones