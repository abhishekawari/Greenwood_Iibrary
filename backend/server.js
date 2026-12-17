const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Book = require("./models/Book");
const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Greenwood Library Backend!");
});

// Add Book API
app.post("/api/books", async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();

        res.status(201).json({
            message: "Book Added Successfully!",
            book: newBook
        });
    } catch (error) {
        res.status(500).json({
            message: "Error Adding Book",
            error: error.message
        });
    }
});

// Get All Books API
app.get("/api/books", async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({
            message: "Error Fetching Books",
            error: error.message
        });
    }
});

// Get Single Book API
app.get("/api/books/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({
            message: "Error Fetching Book",
            error: error.message
        });
    }
});

// Update Book API
app.put("/api/books/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.json({
            message: "Book Updated Successfully!",
            book: updatedBook
        });
    } catch (error) {
        res.status(500).json({
            message: "Error Updating Book",
            error: error.message
        });
    }
});

// Delete Book API
app.delete("/api/books/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book Not Found"
            });
        }

        res.json({
            message: "Book Deleted Successfully!"
        });
    } catch (error) {
        res.status(500).json({
            message: "Error Deleting Book",
            error: error.message
        });
    }
});

// Server Start
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});