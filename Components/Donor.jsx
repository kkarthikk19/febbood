import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Panel.css";

const Donor = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const [userData, setUserData] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const requiredFields = [
    "name",
    "username",
    "email",
    "password",
    "age",
    "bloodgroup",
    "phonenum"
  ];

  const isProfileIncomplete = () => {
    if (!userData) return false;
    return requiredFields.some(
      (field) =>
        !userData[field] || userData[field].toString().trim() === ""
    );
  };

  // ✅ SEND REQUEST TO ADMIN
  const handleRequest = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3000/request/${userData._id}`
      );
      localStorage.setItem("user", JSON.stringify(res.data));
      setUserData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page">
      {/* NAVBAR */}
      <div className="admin-navbar">
        <span className="nav-title">Donor Panel</span>

        <div className="menu-container">
          <button className="menu-btn" onClick={() => setShowMenu(!showMenu)}>
            ☰
          </button>

          {showMenu && (
            <div className="dropdown">
              <button onClick={() => navigate("/profile")}>My Profile</button>
              <br />
              <button onClick={() => navigate("/update")}>Update Profile</button>
              <br />
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      <br /><br />

      {/* WELCOME */}
      <div className="welcome-text">
        Welcome {userData?.name || "User"}
      </div>

      <br />

      {isProfileIncomplete() && (
        <div className="incomplete-profile">
          ⚠️ Incomplete Profile. Please update your details.
        </div>
      )}

      {/* MOTIVATION MESSAGE */}
      <div className="donor-message-wrapper">
        <div className="donor-message-box">
          <p>
            By choosing to donate blood, you have taken a powerful step toward
            serving humanity.
            <p>
              Your selfless act gives hope, saves lives, and brings strength to
              those in need.
            </p>
            One donation can make a life-changing difference for patients and
            families.
            Your kindness reflects true compassion and responsibility.
            Thank you for standing up for humanity and being a real-life hero
            through your generosity.
          </p>
        </div>
      </div>
<br /><br />
      {/* ================= REQUEST SECTION ================= */}
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <p style={{ fontStyle: "italic", color: "gray" }}>
          Click the button to contact Admin
        </p>
<br />
        <button
          onClick={handleRequest}
          disabled={userData.requestStatus === "pending"}
          style={{
            padding: "10px 25px",
            backgroundColor: "#e62f2f",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor:
              userData.requestStatus === "pending"
                ? "not-allowed"
                : "pointer"
          }}
        >
          {userData.requestStatus === "pending"
            ? "Request Sent"
            : "Request"}
        </button>
<br />
        {userData.decision === "accepted" && (
          <p style={{ color: "green", marginTop: "10px" }}>
            ✅ Request accepted, Admin will contact you shortly
          </p>
        )}

        {userData.decision === "rejected" && (
          <p style={{ color: "red", marginTop: "10px" }}>
            ❌ Request rejected
          </p>
        )}
      </div>
    </div>
  );
};

export default Donor;
