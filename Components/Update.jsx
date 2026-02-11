import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  TextField,
  Typography,
  IconButton,
  InputAdornment
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
import "./Panel.css";

const UpdateProfile = () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    age: "",
    bloodgroup: "",
    phonenum: ""
  });


  useEffect(() => {
    if (storedUser) {
      setFormData({
        name: storedUser.name || "",
        username: storedUser.username || "",
        email: storedUser.email || "",
        age: storedUser.age || "",
        bloodgroup: storedUser.bloodgroup || "",
        phonenum: storedUser.phonenum || ""
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:3000/update/${storedUser._id}`,
        formData
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Profile updated successfully!");
    } catch (error) {
      alert("Update failed");
      console.error(error);
    }
  };

  return (
    <div className="page">
      <Card sx={{ width: 420, mx: "auto", mt: 5 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            Update Profile
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Phone Number"
              name="phonenum"
              type="tel"
              value={formData.phonenum}
              onChange={handleChange}
              margin="normal"
            />
              

            <TextField
              fullWidth
              label="Age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              margin="normal"
            />

            <TextField
              fullWidth
              select
              label="Blood Group"
              name="bloodgroup"
              value={formData.bloodgroup}
              onChange={handleChange}
              margin="normal"
            >
              {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(bg => (
                <MenuItem key={bg} value={bg}>
                  {bg}
                </MenuItem>
              ))}
            </TextField>

            <Button
              type="submit"
              fullWidth
              sx={{
                mt: 3,
                background: "#e62f2fff",
                color: "white",
                "&:hover": { background: "#c62828" }
              }}
            >
              Update Profile
            </Button>
          </Box>
        </CardContent>
      </Card>
    </div>
  );
};

export default UpdateProfile;
