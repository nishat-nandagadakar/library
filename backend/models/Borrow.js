const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
    },

    issueDate: {
      type: Date,
      default: Date.now,
    },

    returnDate: Date,

    status: {
      type: String,
      default: "Issued",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Borrow", borrowSchema);