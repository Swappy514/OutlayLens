const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
