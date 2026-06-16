const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  borrowBook,
  myBooks,
  returnBook,
} = require("../controllers/borrowController");

router.post("/", auth, borrowBook);

router.get("/my-books", auth, myBooks);

router.put("/return/:id", auth, returnBook);

module.exports = router;