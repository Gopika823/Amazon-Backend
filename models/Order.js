const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: Array,
    totalAmount: Number,
    paymentMethod: String,
    status: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
