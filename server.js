const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static("public"));

// Routes
const productRoutes =
  require("./routes/productRoutes");

app.use("/api/products",
productRoutes);

// Error Middleware
const errorHandler =
  require("./middleware/errorHandler");

// Home Route
app.get("/", (req, res) => {

  res.send(
    "Welcome to Ecommerce API"
  );

});

// Centralized Error Handler
app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});