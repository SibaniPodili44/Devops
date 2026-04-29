const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json([
    { id: 1, name: "abc", age: 26 },
    { id: 2, name: "www", age: 23 }
  ]);
});

app.listen(5500, () => {
  console.log("app running on port 5500");
});