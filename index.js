// import
const express = require("express");
require("./connection");
const bloodmodel = require("./models/bloodapp");
const cors = require("cors");
const bcrypt = require('bcrypt');

// initialize
const app = express();

// middleware
app.use(express.json());
app.use(cors());

// ADD API
app.post("/add", async (req, res) => {
  try {
    const data = req.body;

    const newUser = new bloodmodel(data);
    await newUser.save();

    res.status(201).json({
      message: "Data added successfully",
      data: newUser
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error adding data"
    });
  }
});


// UPDATE PROFILE API
app.put("/update/:id", async (req, res) => {
  try {
    const updatedUser = await bloodmodel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});





//delete user
app.delete("/delete/:id", async (req, res) => {
  try {
    await bloodmodel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// --- SECURE SIGNUP ---
app.post("/signup", async (req, res) => {
  try {
    const { password, ...otherDetails } = req.body;
    // Hash the password with a salt round of 10
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = new bloodmodel({
      ...otherDetails,
      password: hashedPassword
    });
    
    await user.save();
    res.status(201).json({ message: "Account created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// GET ALL DONORS
app.get("/donors", async (req, res) => {
  try {
    const donors = await bloodmodel.find({ role: "donor" });
    res.status(200).json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// GET ALL RECEIVERS
app.get("/receivers", async (req, res) => {
  try {
    const receivers = await bloodmodel.find({ role: "receiver" });
    res.status(200).json(receivers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// --- SECURE LOGIN ---
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await bloodmodel.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare the plain text password with the hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    res.status(200).json({ message: "Login successful", role: user.role, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


//user click request
app.put("/request/:id", async (req, res) => {
  const user = await bloodmodel.findByIdAndUpdate(
    req.params.id,
    {
      requestStatus: "pending",
      decision: "none"
    },
    { new: true }
  );
  res.json(user);
});


//accept or reject
app.put("/request/:id/:decision", async (req, res) => {
  const user = await bloodmodel.findByIdAndUpdate(
    req.params.id,
    {
      requestStatus: "none",   // ✅ reset immediately
      decision: req.params.decision
    },
    { new: true }
  );
  res.json(user);
});







// port
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});