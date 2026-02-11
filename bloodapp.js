const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  username: String,
  password: String,
  role: String,
  email: String,
  phonenum: Number,
  age: Number,
  bloodgroup: String,

  // 🔹 REQUEST SYSTEM
  requestStatus: {
    type: String,
    default: "none" // none | pending
  },
  decision: {
    type: String,
    default: "none" // none | accepted | rejected
  }
});

module.exports =
  mongoose.models.bloodapp || mongoose.model("bloodapp", schema);