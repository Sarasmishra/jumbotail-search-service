const { products } = require("../data/productStore");
const Product = require("../models/product.model");
const { v4: uuidv4 } = require("uuid");

/**
 * Create and store a new product in the catalog
 */
const addProduct = (payload) => {
  const product = new Product({
    productId: uuidv4(),
    title: payload.title,
    description: payload.description,
    category: payload.category,
    brand: payload.brand,
    rating: payload.rating || 0,
    ratingCount: payload.ratingCount || 0,
    price: payload.price,
    mrp: payload.mrp,
    stock: payload.stock || 0,
    unitsSold: payload.unitsSold || 0,
    returnRate: payload.returnRate || 0,
    metadata: payload.metadata || {}
  });

  products.push(product);
  return product;
};

/**
 * Update metadata of an existing product
 */
const updateProductMetadata = (productId, metadata) => {
  const product = products.find(p => p.productId === productId);

  if (!product) {
    throw new Error("Product not found");
  }

  product.metadata = {
    ...product.metadata,
    ...metadata
  };

  return product;
};

module.exports = {
  addProduct,
  updateProductMetadata
};
