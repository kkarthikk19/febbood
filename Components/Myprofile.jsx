import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Typography,
  Dialog,
  DialogTitle,
  DialogActions
} from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Panel.css";

const Myprofile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [openDelete, setOpenDelete] = useState(false);

  const isProfileIncomplete = () => {
    if (!user) return true;
    return (
      !user.name ||
      !user.username ||
      !user.email ||
      !user.age ||
      !user.bloodgroup ||
      !user.phonenum
    );
  };

  const details = [
    { label: "Name", value: user?.name },
    { label: "Username", value: user?.username },
    { label: "Email", value: user?.email },
    { label: "Age", value: user?.age },
    { label: "Blood Group", value: user?.bloodgroup },
    { label: "Phone no.", value: user?.phonenum }
  ];

  // 🗑️ Delete account
  const handleDeleteAccount = async () => {
    try {
      await axios.delete(`http://localhost:3000/delete/${user._id}`);
      localStorage.clear();
      navigate("/login");
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className="page">
      <Card
        sx={{
          width: 450,
          borderRadius: 3,
          boxShadow: 4,
          mx: "auto",
          mt: 5
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            background: "#e62f2fff",
            color: "white",
            textAlign: "center",
            p: 4
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            USER PROFILE
          </Typography>
          <Typography variant="body2">
            BLOOD DONATION PORTAL
          </Typography>
        </Box>

        {/* AVATAR */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: -4 }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              border: "4px solid white"
            }}
          />
        </Box>

        {/* ROLE */}
        <Box sx={{ textAlign: "center", mt: 1 }}>
          <Chip
            label={user?.role?.toUpperCase() || "USER"}
            sx={{
              background: "#e62f2fff",
              color: "white",
              fontWeight: "bold"
            }}
          />
        </Box>

        <CardContent sx={{ px: 3 }}>
          {/* WARNING */}
          {isProfileIncomplete() && (
            <Typography
              color="error"
              fontWeight="bold"
              mb={2}
              textAlign="center"
            >
              ⚠️ Incomplete Profile
            </Typography>
          )}

          {/* DETAILS */}
          {details.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                mb: 1.5
              }}
            >
              <Typography fontWeight="bold" sx={{ minWidth: 120 }}>
                {item.label} :
              </Typography>

              <Typography
                sx={{
                  background: "#f5f5f5",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  whiteSpace: "nowrap"
                }}
              >
                {item.value || "N/A"}
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Typography fontWeight="bold" textAlign="center">
            donate blood, save lives ❤️
          </Typography>

        
        </CardContent>
      </Card>
        {/* DELETE ACCOUNT BUTTON */}
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Button
              variant="contained"
              color="error"
              onClick={() => setOpenDelete(true)}
            >
              Delete My Account
            </Button>
          </Box>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
      >
        <DialogTitle>
          Are you sure, Do you want to delete your account?
        </DialogTitle>

        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>
            Cancel
          </Button>
          <Button
            color="error"
            onClick={handleDeleteAccount}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Myprofile;
