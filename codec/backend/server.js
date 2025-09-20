const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Routes
app.use("/products", require("./routes/products"));
app.use("/users", require("./routes/users"));
app.use("/orders", require("./routes/orders"));

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));


app.get("/", (req, res) => {
  res.send("Welcome to the Simple E-commerce API");
});

