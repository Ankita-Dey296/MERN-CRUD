const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    BookName: {
      type: String,
      required: true,
    },
    BookTitle: {
      type: String,
      required: true,
    },
    Author: {
      type: String,
      required: true,
    },
    SellingPrice: {
      type: String,
      required: true,
    },
    PublishDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);

module.exports = { Book };