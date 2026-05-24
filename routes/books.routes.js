const express = require("express");

const router = express.Router();
const BookModal = require("../models/books.models");
const { validationResult } = require("express-validator");
const {
  createBookValidator,
  handleValidationErrors,
} = require("../validators/book.validator");

router.post(
  "/",
  createBookValidator,
  handleValidationErrors,
  async (req, res) => {
    try {
      const newBook = await BookModal.create(req.body);
      return res.status(201).json(newBook);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  },
);

router.get("/", async (_, res) => {
  const books = await BookModal.find();
  return res.status(200).json(books);
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await BookModal.findById(id);
    if (!book) {
      return res.status(400).json({ message: `book not found with id: ${id}` });
    }
    return res.status(200).json(book);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await BookModal.findByIdAndDelete(id);
    if (!book) {
      return res.status(400).json({ message: `book not found with id: ${id}` });
    }
    return res
      .status(200)
      .json({ message: `book deleted successfully - ${book.id}` });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await BookModal.findByIdAndUpdate(id, req.body, { new: true });
    if (!book) {
      return res.status(400).json({ message: `book not found with id: ${id}` });
    }
    return res.status(200).json({ message: "book updated successfully", book });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;
