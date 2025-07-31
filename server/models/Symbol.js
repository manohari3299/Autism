const mongoose = require("mongoose");

const symbolSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
});

module.exports = mongoose.model("Symbol", symbolSchema);
