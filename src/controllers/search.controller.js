const { products } = require("../data/productStore");
const { rankProducts } = require("../services/ranking.service");

/**
 * Search and rank products
 * GET /api/v1/search/product?query=
 */
const searchProducts = (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Search query is required"
      });
    }

    const rankedProducts = rankProducts(products, query);

    return res.status(200).json({
      count: rankedProducts.length,
      data: rankedProducts
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  searchProducts
};
