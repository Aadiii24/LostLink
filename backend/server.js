const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Item = require("./models/Item");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("LostLink Backend is running!");
});

// Create a lost item report
app.post("/api/items", async (req, res) => {
  try {
    const newItem = new Item({
  itemName: req.body.itemName,
  category: req.body.category,
  description: req.body.description,
  location: req.body.location,
  dateLost: req.body.dateLost,
  contact: req.body.contact,
  image: req.body.image || "",
  status: req.body.status || "Lost",
});

    const savedItem = await newItem.save();

    res.status(201).json({
      message: "Item reported successfully!",
      item: savedItem,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving item",
      error: error.message,
    });
  }
});

// Get all items
app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching items",
      error: error.message,
    });
  }
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas connected successfully!");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});