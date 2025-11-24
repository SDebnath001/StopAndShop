import "./Login.css";
import { useState } from "react";
import { auth } from "../../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

//To make it faster i have used chatGPT for the firebase auth :)
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const formatError = (code) => {
    switch (code) {
      case "auth/wrong-password":
        return "Incorrect password.";
      case "auth/user-not-found":
        return "Account does not exist. Creating a new one...";
      case "auth/invalid-email":
        return "Invalid email format.";
      case "auth/email-already-in-use":
        return "Email already in use.";
      case "auth/weak-password":
        return "Password must be at least 6 characters.";
      default:
        return "Something went wrong. Please try again.";
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMsg("");
  setLoading(true);

  try {
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Auth Object:", auth);

    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful!");
    navigate("/youraccount");
  } catch (err) {
    if (err.code === "auth/user-not-found") {
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Account created successfully!");
        navigate("/youraccount");
      } catch (registerErr) {
        console.log("FIREBASE LOGIN ERROR:", err);
        setErrorMsg(formatError(registerErr.code));
      }
    } else {
      setErrorMsg(formatError(err.code));
    }
  }

  setLoading(false);
};

  return (
    <div className="login-portal">
      <div>
        <h1>LOGIN & REGISTRATION</h1>
        <div>
          <img src="./STOP & SHOP.svg" alt="platform logo" className="logo" />
        </div>
      </div>
      <div className="form-bg">
        <form className="form-data" onSubmit={handleSubmit}>
          {errorMsg && <p className="error">{errorMsg}</p>}
          <div>
            <label htmlFor="UserName" className="UserName">
              Your Email
            </label>
            <input
              type="email"
              className="username-field"
              placeholder="Type Your email - example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="UserPass" className="UserPass">
              Your Password
            </label>
            <input
              type="password"
              className="userpass-field"
              placeholder="Capital & Small latter, Numbers, Symbol"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="login-btn">
            <button type="submit" id="loginBTN" disabled={loading}>
              {loading ? "Please Wait..." : "Login or Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
