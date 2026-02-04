class Product {
    constructor({
      productId,
      title,
      description,
      category,
      brand,
      rating,
      ratingCount,
      price,
      mrp,
      stock,
      unitsSold,
      returnRate,
      metadata
    }) {
      this.productId = productId;
      this.title = title;
      this.description = description;
      this.category = category;     // mobile, accessory, etc.
      this.brand = brand;           // apple, samsung, etc.
      this.rating = rating;         // 0 - 5
      this.ratingCount = ratingCount;
      this.price = price;
      this.mrp = mrp;
      this.stock = stock;
      this.unitsSold = unitsSold;
      this.returnRate = returnRate; // percentage
      this.metadata = metadata || {};
    }
  }
  
  module.exports = Product;
  