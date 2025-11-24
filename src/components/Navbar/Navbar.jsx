import './Navbar.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <h1>
        <Link to={"/"}><img src="STOP & SHOP.svg" alt="logo" /></Link></h1>
      <ul className='links'>
        <li><Link to={"/"}>Home</Link></li>
        <li><Link to={"/orders"}>Your Orders</Link></li>
        <li><Link to={"/contact"}>Contact</Link></li>
      </ul>
      <div className='icons'>
        <div>
          <Link to={"/cart"}>
            <i className="bi bi-cart-fill"></i>
            <div>Cart</div>
          </Link>
          <Link to={"/wishlist"}>
            <i className="bi bi-heart-fill"></i>
            <div>Wishlist</div>
          </Link>
          <Link to={"/youraccount"}>
            <i className="bi bi-person-circle"></i>
            <div>Account</div>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
