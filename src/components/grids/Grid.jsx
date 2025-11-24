import "./Grid.css";
import { Link } from "react-router-dom";

const Grid = () => {
  return (
    <div className="grid">
      <div className="ineer-grid-1">
        <div className="box-grid-1">
          <div className="box-1">
            <div>
              <input
                type="search"
                className="search-box"
                placeholder="Search Products"
              />
            </div>
            <div className="content">
              <Link to={"/jewelry"}>
                <img
                  src="/Landing-imgs/jewelry.jpg"
                  alt="jewelry"
                  className="jewelry-img"
                />
                <button className="shop-btn">Shop Now </button>
              </Link>
            </div>
          </div>
          <div className="box-2 content">
            <Link to={"/watches"}>
              <img
                src="/Landing-imgs/watch-img-1.jpg"
                alt="watch-category"
                className="watch-img"
              />
              <button className="shop-btn">
                <span className="bi bi-arrow-right"></span>
              </button>
            </Link>
          </div>
        </div>
        <div className="box-grid-2">
          <div className="box-3 content">
            <Link to={"/computer"}>
              <img src="/apple-keyboard.jpg" alt="" className="apple-key" />
              <button className="shop-btn">
                <span className="bi bi-arrow-right"></span>
              </button>
            </Link>
          </div>
          <div className="box-4 content">
            <Link to={"/shoes"}>
              <img src="/Landing-imgs/shoe-1.jpg" alt="" className="shoe" />
              <button className="shop-btn">
                <span className="bi bi-arrow-right"></span>
              </button>
            </Link>
          </div>
        </div>
      </div>
      <div className="inner-grid-2 content">
        <Link to={"/headphones"}>
          <img src="/Landing-imgs/girl-headphone.jpg" alt="girl-headphone" />
          <button className="shop-btn">Shop Now </button>
        </Link>
      </div>
    </div>
  );
};

export default Grid;
