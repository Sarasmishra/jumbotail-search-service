const express = require("express");

const app = express();

// Global middlewares
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "OK",
    service: "jumbotail-search-service"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
