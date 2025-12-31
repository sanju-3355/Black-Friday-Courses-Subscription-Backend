const mongoose = require("mongoose");

const subSchema = new mongoose.Schema({
  userId: String,
  courseId: String,
  pricePaid: Number,
  subscribedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Subscription", subSchema);
