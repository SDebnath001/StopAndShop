import './Navbar.css'
import { Link } from 'react-router-dom'
const Navbar2 = () => {
  return (
    <div>
        <nav>
      <h1>
        <Link to={"/"}>
            <img src="/STOP & SHOP.svg" alt="logo" />
        </Link>
        </h1>
      <div style={{width:'50%'}}>
        <input type="text" className='search-box' placeholder='Search products here' />
      </div>
      <div className='icons'>
        <div>
          <Link to={"/cart"}>
            <i className="bi bi-cart-fill"></i>
          </Link>
          <Link to={"/wishlist"}>
            <i className="bi bi-heart-fill"></i>
          </Link>
          <Link to={"/youraccount"}>
            <i className="bi bi-person-circle"></i>
          </Link>
        </div>
      </div>
    </nav>
    </div>
  )
}

export default Navbar2