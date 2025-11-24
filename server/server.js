import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = 5000;
//Using middleware to conncet the app with this port path
app.use(cors());
app.use(express.json());
//Connecting to mongoDB
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected ✅")).catch(err => console.error("MongoDb Error", err));

const productSchema = new mongoose.Schema({
  Category: String,
  Product: String,
  Price: Number,
  Description: String,
  Brand: String,
  Image: String,
  Ratings: Number
});
const Product = mongoose.model("Product", productSchema);

// Get all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get products by category
app.get("/api/products/category/:category", async (req, res) => {
  const category = req.params.category.toLowerCase();
  const products = await Product.find({ Category: { $regex: new RegExp(category, "i") } });
  res.json(products);
});

//Getting a specific products from the categories
app.get("/api/products/id/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error });
  }
});

// Serve React build
app.use(express.static(path.join(__dirname, "client/build")));

const reactRoutes = [
  "/", "/orders", "/contact", "/help",
  "/furnitures", "/watches", "/shoes", "/jewelry", "/eyeware", "/pants", "/tshirts", "/mobiles",
  "/laptops", "/headphones", "/cart",
  "/wishlist", "/youraccount"
];

reactRoutes.forEach(route => {
  app.get(route, (req, res) => {
    res.sendFile(path.join(__dirname, "client/build", "index.html"));
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});