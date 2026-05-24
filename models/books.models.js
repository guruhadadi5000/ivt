const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
  bookName: {
    type: String,
    required: [true, "Book name is required"],
    minLength: [3, "Book should be min 3 char"],
    maxLength: [100, "Book should be min 100 char"],
  },
  countInStock: {
    type: Number,
    required: true,
    required: [true, "Count in stock is required"],
  },
  price: {
    type: Number,
    required: true,
    required: [true, "Price is required"],
  },
  dateCreated: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String,
    default: "",
    validate: {
      validator: function (v) {
        if (!v) return true;
        return /^https?:\/\/.+/.test(v);
      },
      message: "image must be valid url",
    },
  },
});

bookSchema.virtual("id").get(function () {
  return this.get("_id").toHexString();
});

bookSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Book", bookSchema);
