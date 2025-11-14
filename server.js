const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

//Load environment variables from config/.env
dotenv.config({ path: "./config/.env" });

//Initialize express app
const app = express();

//Middleware to parse JSON body
app.use(express.json());

//Import the User model
const User = require("./models/User");

// -------------- DATABASE CONNECTION ----------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Database connection error:", err));

// ------------------ ROUTES ------------------
//GET ALL USERS
app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); //Find all users
    res.json(users); //Returns them as response
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//ADD A NEW USER
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body); //Create new user form request body
    const savedUser = await newUser.save(); //Save to DB
    res.json(savedUser); //Return saved user
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//EDIT A USER BBY ID (UPDATE)
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, //ID from the URL
      req.body, //New data
      { new: true } //Return updated document
    );
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//DELETE A USER BY ID
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User successfully deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
