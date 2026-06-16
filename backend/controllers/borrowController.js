const Borrow = require("../models/Borrow");
const Book = require("../models/Book");

exports.borrowBook = async (req, res) => {
  try {
    const book = await Book.findById(req.body.bookId);

    if (book.quantity <= 0) {
      return res.status(400).json({
        message: "Book Not Available",
      });
    }

    book.quantity -= 1;
    await book.save();

    const borrow = await Borrow.create({
      userId: req.user.id,
      bookId: req.body.bookId,
    });

    res.status(201).json(borrow);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.myBooks = async (req, res) => {
  try {
    const books = await Borrow.find({
      userId: req.user.id,
    }).populate("bookId");

    res.json(books);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.returnBook = async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id);

    borrow.status = "Returned";
    borrow.returnDate = new Date();

    await borrow.save();

    res.json({
      message: "Book Returned",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};