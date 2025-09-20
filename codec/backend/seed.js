const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Product = mongoose.model("Product", new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
}));

async function seed() {
  await Product.deleteMany({}); // clear old data

  await Product.insertMany([
    {
      name: "Laptop",
      description: "Powerful laptop with 16GB RAM and 512GB SSD",
      price: 75000,
      image: "https://via.placeholder.com/150?text=Laptop",
    },
    {
      name: "Smartphone",
      description: "Latest smartphone with 5G and 128GB storage",
      price: 30000,
      image: "https://via.placeholder.com/150?text=Phone",
    },
    {
      name: "Headphones",
      description: "Noise-cancelling over-ear headphones",
      price: 5000,
      image: "https://via.placeholder.com/150?text=Headphones",
    },
  ]);

  console.log("✅ Sample products inserted!");
  mongoose.connection.close();
}

seed();
