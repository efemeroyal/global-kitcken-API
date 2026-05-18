require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const recipeRoutes = require("./routes/recipeRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

connectDB();

app.use(express.json());

app.use("/recipes", recipeRoutes);

app.get("/", (req, res) => {
  res.json({ message: "The Global Kitchen API is running 🍳" });
});

// 404 handler for unmatched routes
app.use((req, res) => {
  res
    .status(404)
    .json({ success: false, error: `Route ${req.originalUrl} not found` });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
