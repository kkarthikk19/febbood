import React, { useState } from "react";
import axios from "axios";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    role: ""
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // handle submit using Axios
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    try {
      const response = await axios.post("http://localhost:3000/signup", formData);

      // If successful
      setSuccess("Account Created ✅");

      // clear form
      setFormData({
        name: "",
        username: "",
        password: "",
        role: ""
      });
    } catch (err) {
      // Axios errors are in err.response
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Server error. Try again later.");
      }
    }
  };






  return (
    <div className="signup-container">
      <h2>Create Account</h2>

      <form className="signup-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          autoComplete="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="password"
          placeholder="Password"
          autoComplete="new-password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="donor">Donor</option>
          <option value="receiver">Receiver</option>
        </select>

        <button type="submit">Sign Up
        </button>
         

        {success && <p className="success-msg">{success}</p>}
        {error && <p className="error-msg">{error}</p>}
      </form>

    </div>
  );
}

export default Signup;
