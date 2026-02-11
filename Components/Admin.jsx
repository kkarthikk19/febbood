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
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogActions
} from "@mui/material";
import "./Panel.css";

const Admin = () => {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [donors, setDonors] = useState([]);
  const [receivers, setReceivers] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteUser, setDeleteUser] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🔄 Fetch all users
  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔄 Reusable fetch function
  const fetchUsers = () => {
    axios
      .get("http://localhost:3000/donors")
      .then((res) => setDonors(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:3000/receivers")
      .then((res) => setReceivers(res.data))
      .catch((err) => console.error(err));
  };

  // ❌ Delete user
  const handleDelete = async () => {
  try {
    await axios.delete(
      `http://localhost:3000/delete/${deleteUser.id}`
    );
    setDeleteUser(null);
    setOpenDelete(false);
    fetchUsers();
  } catch (err) {
    console.error(err);
  }
};


  // ✅ Accept / Reject request
  const handleRequestAction = async (id, status) => {
    try {
      await axios.put(`http://localhost:3000/request/${id}/${status}`);
      fetchUsers();
    } catch (err) {
      console.error("Action failed", err);
    }
  };

  // 🎨 Styles
  const tableStyle = {
    width: "1000px",
    mx: "auto",
    mt: 3,
    borderRadius: 2,
    boxShadow: 4,
    overflow: "hidden"
  };

  const headerCell = {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  };

  return (
    <div className="page">
      {/* NAVBAR */}
      <div className="admin-navbar">
        <span className="nav-title">Admin Panel</span>

        <div className="menu-container">
          <button className="menu-btn" onClick={() => setShowMenu(!showMenu)}>
            ☰
          </button>

          {showMenu && (
            <div className="dropdown">
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>

      {/* WELCOME */}
      <div className="welcome-text">
        Welcome {user?.name || "User"}
      </div>

      {/* ================= DONOR TABLE ================= */}
      <h2 style={{ textAlign: "center", marginTop: "30px" }}>
        Donor Details
      </h2>

      <TableContainer component={Paper} sx={tableStyle}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e62f2f" }}>
              <TableCell sx={headerCell}>Sl No</TableCell>
              <TableCell sx={headerCell}>Name</TableCell>
              <TableCell sx={headerCell}>Username</TableCell>
              <TableCell sx={headerCell}>Email</TableCell>
              <TableCell sx={headerCell}>Phone No</TableCell>
              <TableCell sx={headerCell}>Age</TableCell>
              <TableCell sx={headerCell}>Blood Group</TableCell>
              <TableCell sx={headerCell}>Action</TableCell>
              <TableCell sx={headerCell}>Accept or Reject</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {donors.map((donor, index) => (
              <TableRow key={donor._id}>
                <TableCell align="center">{index + 1}</TableCell>
                <TableCell align="center">{donor.name}</TableCell>
                <TableCell align="center">{donor.username}</TableCell>
                <TableCell align="center">{donor.email}</TableCell>
                <TableCell align="center">{donor.phonenum}</TableCell>
                <TableCell align="center">{donor.age}</TableCell>
                <TableCell align="center">{donor.bloodgroup}</TableCell>

                {/* DELETE */}
                <TableCell align="center">
                  <Button
                    color="error"
                    variant="contained"
                    size="small"
                    onClick={() => {
                      setDeleteUser({ id: donor._id, type: "donors" });
                      setOpenDelete(true);
                    }}
                  >
                    Delete
                  </Button>
                </TableCell>

                {/* ACCEPT / REJECT */}
                <TableCell align="center">
                  {donor.requestStatus === "pending" ? (
                    <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                      <Button
                        color="success"
                        variant="contained"
                        size="small"
                        onClick={() => handleRequestAction(donor._id, "accepted")}
                      >
                        ACCEPT
                      </Button>

                      <Button
                        color="error"
                        variant="contained"
                        size="small"
                        onClick={() => handleRequestAction(donor._id, "rejected")}
                      >
                        REJECT
                      </Button>
                    </div>
                  ) : (
                    <span style={{ color: "gray" }}>—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ================= RECEIVER TABLE ================= */}
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Receiver Details
      </h2>

      <TableContainer component={Paper} sx={tableStyle}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#e62f2f" }}>
              <TableCell sx={headerCell}>Sl No</TableCell>
              <TableCell sx={headerCell}>Name</TableCell>
              <TableCell sx={headerCell}>Username</TableCell>
              <TableCell sx={headerCell}>Email</TableCell>
              <TableCell sx={headerCell}>Phone No</TableCell>
              <TableCell sx={headerCell}>Age</TableCell>
              <TableCell sx={headerCell}>Blood Group</TableCell>
              <TableCell sx={headerCell}>Action</TableCell>
              <TableCell sx={headerCell}>Accept or Reject</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {receivers.map((receiver, index) => (
              <TableRow key={receiver._id}>
                <TableCell align="center">{index + 1}</TableCell>
                <TableCell align="center">{receiver.name}</TableCell>
                <TableCell align="center">{receiver.username}</TableCell>
                <TableCell align="center">{receiver.email}</TableCell>
                <TableCell align="center">{receiver.phonenum}</TableCell>
                <TableCell align="center">{receiver.age}</TableCell>
                <TableCell align="center">{receiver.bloodgroup}</TableCell>

                {/* DELETE */}
                <TableCell align="center">
                  <Button
                    color="error"
                    variant="contained"
                    size="small"
                    onClick={() => {
                      setDeleteUser({ id: receiver._id, type: "receivers" });
                      setOpenDelete(true);
                    }}
                  >
                    DELETE
                  </Button>
                </TableCell>

                {/* ACCEPT / REJECT */}
                <TableCell align="center">
                  {receiver.requestStatus === "pending" ? (
                    <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                      <Button
                        color="success"
                        variant="contained"
                        size="small"
                        onClick={() => handleRequestAction(receiver._id, "accepted")}
                      >
                        ACCEPT
                      </Button>

                      <Button
                        color="error"
                        variant="contained"
                        size="small"
                        onClick={() => handleRequestAction(receiver._id, "rejected")}
                      >
                        REJECT
                      </Button>
                    </div>
                  ) : (
                    <span style={{ color: "gray" }}>—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>
          Are you sure, Do you want to remove the account?
        </DialogTitle>

        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Admin;
