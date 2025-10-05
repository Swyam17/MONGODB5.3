require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
console.log("MONGO_URI:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected for seeding...");

    await Product.deleteMany(); // clear old data

    await Product.insertMany([
      {
        name: "T-Shirt",
        price: 499,
        category: "Clothing",
        variants: [
          { color: "Red", size: "M", stock: 10 },
          { color: "Blue", size: "L", stock: 5 }
        ]
      },
      {
        name: "Sneakers",
        price: 2999,
        category: "Footwear",
        variants: [
          { color: "Black", size: "8", stock: 7 },
          { color: "White", size: "9", stock: 3 }
        ]
      },
      {
        name: "Laptop",
        price: 55000,
        category: "Electronics",
        variants: [
          { color: "Silver", size: "15 inch", stock: 4 }
        ]
      }
    ]);

    console.log("✅ Sample products inserted!");
    process.exit();
  })
  .catch(err => console.error(err));
