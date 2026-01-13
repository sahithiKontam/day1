const express = require("express");
const app = express();

app.use(express.json());

let notes = [];

// GET all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// POST new note
app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.json({ message: "Note added" });
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
