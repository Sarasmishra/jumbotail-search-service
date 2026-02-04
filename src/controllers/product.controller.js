const productService = require("../services/product.service");

/**
 * Create a new product
 * POST /api/v1/product
 */
const createProduct = (req, res) => {
  try {
    const product = productService.addProduct(req.body);

    return res.status(201).json({
      productId: product.productId
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};

/**
 * Update product metadata
 * PUT /api/v1/product/meta-data
 */
const updateProductMetadata = (req, res) => {
  try {
    const { productId, metadata } = req.body;

    const product = productService.updateProductMetadata(
      productId,
      metadata
    );

    return res.status(200).json(product);
  } catch (error) {
    return res.status(404).json({
      message: error.message
    });
  }
};

module.exports = {
  createProduct,
  updateProductMetadata
};
