const { body, validationResult } = require("express-validator");

const createBookValidator = [
  body("bookName").notEmpty().withMessage("bookname cannot be empty"),
  body("price").notEmpty().withMessage("price cannot be empty"),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = { createBookValidator, handleValidationErrors };
