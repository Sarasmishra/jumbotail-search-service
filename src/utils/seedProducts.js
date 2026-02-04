const { products } = require("../data/productStore");
const Product = require("../models/product.model");
const { v4: uuidv4 } = require("uuid");

const brands = ["apple", "samsung", "xiaomi", "oneplus", "realme"];
const colors = ["black", "white", "red", "blue", "green"];
const storages = ["64gb", "128gb", "256gb"];

const generateProducts = (count = 1000) => {
  for (let i = 0; i < count; i++) {
    const brand = brands[i % brands.length];
    const price = Math.floor(Math.random() * 60000) + 10000;

    products.push(
      new Product({
        productId: uuidv4(),
        title: `${brand} mobile model ${i}`,
        description: `${brand} smartphone with great features`,
        category: "mobile",
        brand,
        rating: +(Math.random() * 5).toFixed(1),
        ratingCount: Math.floor(Math.random() * 5000),
        price,
        mrp: price + 5000,
        stock: Math.floor(Math.random() * 100),
        unitsSold: Math.floor(Math.random() * 10000),
        returnRate: Math.random() * 10,
        metadata: {
          color: colors[i % colors.length],
          storage: storages[i % storages.length]
        }
      })
    );
  }
};

module.exports = {
  generateProducts
};
