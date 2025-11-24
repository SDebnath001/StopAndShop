import { Link } from "react-router-dom";
import './Categorybar.css'

const Categorybar = () => {

  return (
    <div className="categorybar">
      <ul className="category-list">
        <li><Link to={"/tshirts"}>T-shirts</Link></li>
        <li><Link to={"/pants"}>Pants</Link></li>
        <li><Link to={"/jewelry"}>Jewelry</Link></li>
        <li><Link to={"/headphones"}>Headphones</Link></li>
        <li><Link to={"/shoes"}>Shoes</Link></li>
        <li><Link to={"/watches"}>Watches</Link></li>
        <li><Link to={"/computer"}>Laptops</Link></li>
        <li><Link to={"/mobiles"}>Mobiles</Link></li>
        <li><Link to={"/eyeware"}>Eyeware</Link></li>
      </ul>
    </div>
  );
};

export default Categorybar;
