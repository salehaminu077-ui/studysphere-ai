const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("StudySphere AI Server is running");
});

// Chat route
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  // TEMP response (we'll plug Gemini after deploy)
  res.json({
    reply: "AI received: " + userMessage
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});