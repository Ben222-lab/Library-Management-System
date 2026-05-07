const Book = require("../models/Book.js");

// BORROW BOOK
exports.borrowBook = async (req, res) => {
    try {
        const { studentId, attendantId, returnDate } = req.body;
        const BookId = req.params.id;

        // find book
        const Book = await Book.findById(BookId);

        if (!Book) {
            return res.status(404).json({ message: "Book not found" });
        }

        // check if already borrowed
        if (Book.status === "OUT") {
            return res.status(400).json({ message: "Book is already borrowed" });
        }

        // update
        Book.status = "OUT";
        Book.borrowedBy = studentId;
        Book.issuedBy = attendantId;
        Book.returnDate = returnDate;

        await Book.save();

        res.status(200).json({
            message: "Book borrowed successfully",
            book
        });

    } catch (error) {
        res.status(500).json({
            message: "Error borrowing book",
            error: error.message
        });
    }
};


// RETURN BOOK
exports.returnBook = async (req, res) => {
    try {
        const BookId = req.params.id;

        const Book = await Book.findById(BookId);

        if (!Book) {
            return res.status(404).json({ message: "Book not found" });
        }

        // must be borrowed first
        if (Book.status === "IN") {
            return res.status(400).json({ message: "Book is not borrowed" });
        }

        // reset fields
        Book.status = "IN";
        Book.borrowedBy = null;
        Book.issuedBy = null;
        Book.returnDate = null;

        await Book.save();

        res.status(200).json({
            message: "Book returned successfully",
            Book
        });

    } catch (error) {
        res.status(500).json({
            message: "Error returning book",
            error: error.message
        });
    }
};

exports.getBook = async (req, res) => {
    try {
        const Book = await Book.findById(req.params.id)
            .populate("authors")
            .populate("borrowedBy")
            .populate("issuedBy");

        if (!Book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json(Book);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};