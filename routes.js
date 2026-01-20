const express = require("express");
const Product = require("./models/Product");
const Order = require("./models/Order");
const Banner = require("./models/Banner");

const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.send("API is working");
});

// PRODUCTS
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json(err);
  }
});


// GET PRODUCTS BY CATEGORY
router.get("/products/category/:category", async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category
    });
    res.json(products);
  } catch (err) {
    res.status(500).json(err);
  }
});


// GET SINGLE PRODUCT BY ID
router.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json(err);
  }
});


// BANNERS (CAROUSEL)
router.get("/banners", async (req, res) => {
  try {
    const banners = await Banner.find();
    res.json(banners);
  } catch (err) {
    res.status(500).json(err);
  }
});

// PLACE ORDER
router.post("/orders", async (req, res) => {
  try {
    const order = new Order({
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      paymentMethod: "Cash on Delivery",
      status: "Order Placed",
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ORDERS
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
