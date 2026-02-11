import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    setError("");
    try {
      const res = await axios.post(
        "http://localhost:3000/login",
        credentials
      );

      // ✅ STORE USER DATA
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "donor") {
        navigate("/donor");
      } else if (res.data.role === "receiver") {
        navigate("/receiver");
      } else {
        navigate("/admin");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="login-container">
  <form className="login-form" autoComplete="off">
    <h2>Login</h2>

    {/* Hidden fields to stop Chrome autofill */}
    <input
      type="text"
      name="fakeuser"
      style={{ display: "none" }}
    />
    <input
      type="password"
      name="fakepassword"
      style={{ display: "none" }}
    />

    <input
      type="text"
      name="username"
      placeholder="Username"
      className="login-input"
      autoComplete="username"
      value={credentials.username}
      onChange={handleChange}
    />

    <div className="password-wrapper">
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        placeholder="Password"
        className="login-input"
        autoComplete="new-password"
        value={credentials.password}
        onChange={handleChange}
      />

      <span
        className="eye-icon"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "🙈" : "👁️"}
      </span>
    </div>

    {error && <p className="error-msg">{error}</p>}

    <button
      type="button"
      className="login-btn"
      onClick={handleLogin}
    >
      Login
    </button>

    <p className="signup-text">New user?</p>
    <button
      type="button"
      className="signup-btn"
      onClick={() => navigate("/signup")}
    >
      Sign up
    </button>
  </form>
</div>

  );
};

export default Login;
