const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "books.json");

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function readBooks() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeBooks(books) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2), "utf8");
}

app.get("/api/books", (req, res) => {
  res.json(readBooks());
});

app.post("/api/books", (req, res) => {
  const { books } = req.body;
  if (!Array.isArray(books)) {
    return res.status(400).json({ error: "Invalid data" });
  }
  writeBooks(books);
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Library server running on port ${PORT}`);
});
