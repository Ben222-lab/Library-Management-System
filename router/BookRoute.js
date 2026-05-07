const express = require("express");
const router = express.Router();

const { borrowBook, returnBook, getBook } = require("../controllers/BookController.js");

// routes
router.post("/Books/:id/borrow", borrowBook);
router.post("/Books/:id/return", returnBook);
router.get("/Books/:id", getBook);

module.exports = router;
