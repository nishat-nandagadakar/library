const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  deleteBook,
  updateBook
} = require("../controllers/bookController");

// Matches: POST http://localhost:5000/api/books/add
router.post("/add", addBook);

// Matches: GET http://localhost:5000/api/books/get
router.get("/get", getBooks);

// Matches: DELETE http://localhost:5000/api/books/:id
router.delete("/:id", deleteBook);

// Matches: PUT http://localhost:5000/api/books/:id
router.put("/:id", updateBook);

module.exports = router;