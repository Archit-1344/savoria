import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    toast.success("Login Successful");

    localStorage.setItem("isLoggedIn", "true");
    window.dispatchEvent(new Event("storage"));
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 800);
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Savoria OS</h1>

        <p>Restaurant Management System</p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <div className="password-box">

          <input
            type={showPassword ? "text":"password"}
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            className="eye-btn"
            onClick={()=>setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash/> : <FaEye/>}
          </button>

        </div>

        <label className="remember">

          <input type="checkbox"/>

          Remember Me

        </label>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        <button
          className="guest-btn"
          onClick={()=>navigate("/dashboard")}
        >
          Continue as Guest
        </button>

      </div>

    </div>
  );
}

export default Login;