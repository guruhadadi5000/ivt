const express = require("express");
const mongoose = require("mongoose");

const port = 3000;
const app = express();
const bookRouter = require("./routes/books.routes");
require("dotenv").config();

const i18next = require("i18next");
const backend = require("i18next-fs-backend");
const middleware = require("i18next-http-middleware");

app.use(express.json());
app.use("/books", bookRouter);

i18next
  .use(backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: "en",
    backend: {
      loadPath: "locales/{{lng}}.json",
    },
  });
app.use(middleware.handle(i18next));

app.get("/testing", async (req, res) => {
  return res.send(req.t("testing"));
});

console.log("env var", process.env.CONNECTION_STRING);

app.get("/", (req, res) => {
  res.send("hello there");
});

app.listen(port, () => {
  console.log(`app running on port ${port}`);
});

const connectionString = process.env.CONNECTION_STRING;

mongoose.connect(connectionString).then(() => console.log("db connected"));
