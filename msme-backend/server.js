const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();   

//  MIDDLEWARE
app.use(cors());
app.use(express.json());  

// ROUTES 
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");
const businessRoutes = require("./routes/businessRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/business", businessRoutes);

//  USER ROUTE 
const User = require("./models/User");

app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// DATABASE 
mongoose.connect("mongodb+srv://admin:admin123@cluster0.3z4rm6w.mongodb.net/msmeDB?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => console.log(err));

//  START SERVER 
app.listen(5000, () => {
  console.log("Server running on port 5000");
});