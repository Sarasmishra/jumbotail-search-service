const express = require("express");
const app = express();
const productRoutes = require("./routes/product.routes");
const searchRoutes = require("./routes/search.routes");
const { generateProducts } = require("./utils/seedProducts");

app.use(express.json());
// seed catalog
generateProducts(1000);

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "OK",
    service: "jumbotail-search-service"
  });
});

app.use("/api/v1/product", productRoutes);
app.use("/api/v1/search", searchRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
