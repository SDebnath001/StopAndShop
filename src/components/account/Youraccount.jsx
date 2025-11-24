import "./Account.css";
import Navbar from "../Navbar/Navbar";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useAuthStore } from "../zustand/authStore";
import { Link } from "react-router-dom";

const Youraccount = () => {
  const { user, logout } = useAuthStore();

  if (!user) {
    return (
      <div>
        <Navbar />
        <div className="container-login" style={{ textAlign: "center", marginTop: "3em" }}>
          <h3>You must be logged in to see this page.</h3>
          <Link to={"/login"} style={{textDecoration: "underline"}}>Go to LOGIN</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h3>Your Account</h3>
        <div className="acc-container">
          <div className="acc-sidebar">
            <div className="acc-img-container">
              <img
                src="/logo-&-SVG/profile-pic.jpg"
                alt="profile image holder"
              />
            </div>
            <div className="acc-user-name">
              <div>Hello,</div>
              <div className="username">{user.displayName || user.email.split("@")[0]}</div>
              <button className="logout" onClick={logout} ><i class="bi bi-power"></i></button>
            </div>
          </div>
          <div className="acc-details">
            <div>
              <dt>Personal Details</dt>
              <div style={{ display: "flex", gap: "2em" }}>
                <dd>{user.displayName || "No Name"}</dd>
              </div>
            </div>
            <div style={{marginTop: "2.5em"}}>
              <dt>Your Email Address</dt>
              <dd>{user.email}</dd>
            </div>
            <div style={{textAlign: "center", marginTop: "4em"}}>
              <span>All of your personal details are totally safe and secured. This is all running on internal servers and all for testing.</span>
              <div style={{marginTop: "2em"}}>
                <button className="del-acc">Delete Account</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Youraccount;
