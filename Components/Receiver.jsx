import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";
import "./Panel.css";

const Receiver = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [donors, setDonors] = useState([]);
  const navigate = useNavigate();

  const [userData, setUserData] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

 const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // BLOOD COMPATIBILITY
  const receiverCompatibility = {
    "O-": ["O-"],
    "O+": ["O-", "O+"],
    "A-": ["O-", "A-"],
    "A+": ["O-", "O+", "A-", "A+"],
    "B-": ["O-", "B-"],
    "B+": ["O-", "O+", "B-", "B+"],
    "AB-": ["O-", "A-", "B-", "AB-"],
    "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"]
  };

  useEffect(() => {
    axios
      .get("http://localhost:3000/donors")
      .then((res) => setDonors(res.data))
      .catch((err) => console.error(err));
  }, []);

  const suitableDonors = donors.filter((donor) =>
    receiverCompatibility[userData?.bloodgroup]?.includes(donor.bloodgroup)
  );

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
        <span className="nav-title">Receiver Panel</span>

        <div className="menu-container">
          <button
            className="menu-btn"
            onClick={() => setShowMenu(!showMenu)}
          >
            ☰
          </button>

          {showMenu && (
            <div className="dropdown">
              <button onClick={() => navigate("/profile")}>My Profile</button>
              <br />
              <button onClick={() => navigate("/update")}>
                Update Profile
              </button>
              <br />
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      {/* WELCOME */}
      <div className="welcome-text">
        Welcome {userData?.name || "User"}
      </div>

      {/* INCOMPLETE PROFILE MESSAGE */}
      {isProfileIncomplete() && (
        <div className="incomplete-profile">
          ⚠️ Incomplete Profile. Please update your details.
        </div>
      )}

      {/* ================= SHOW ONLY IF PROFILE IS COMPLETE ================= */}
      {!isProfileIncomplete() && (
        <>
          {/* DONOR TABLE */}
          <div className="donor-table-container">
            <h2 className="donor-table-heading">Compatible Donors</h2>

            {suitableDonors.length === 0 ? (
              <p style={{ textAlign: "center" }}>
                No compatible donors available
              </p>
            ) : (
              <TableContainer
                component={Paper}
                sx={{ width: "800px", mx: "auto" }}
              >
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#e62f2f" }}>
                      <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                        Sl No
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                        Name
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                        Age
                      </TableCell>
                      <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                        Blood Group
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {suitableDonors.map((donor, index) => (
                      <TableRow key={donor._id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{donor.name}</TableCell>
                        <TableCell>{donor.age}</TableCell>
                        <TableCell>{donor.bloodgroup}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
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

            <br />

            {userData.decision === "rejected" && (
              <p style={{ color: "red", marginTop: "10px" }}>
                ❌ Request rejected
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Receiver;
