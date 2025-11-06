// ✅ Basic Node.js + Express server

import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// Root endpoint (test)
app.get("/", (req, res) => {
  res.send("✅ Interview Bot API is running!");
});

// Test POST endpoint
app.post("/save", (req, res) => {
  console.log("📩 Received data:", req.body);
  res.json({ message: "Data received successfully", data: req.body });
});

// Start the server
app.listen(4000, () => {
  console.log("🚀 Server running on http://localhost:4000");
});
