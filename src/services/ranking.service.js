/**
 * Ranking & Search Service
 * Handles query understanding and product scoring
 */

const normalizeText = (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .trim();
  };
  
  const extractIntent = (query) => {
    const intent = {
      isCheap: false,
      isLatest: false,
      maxPrice: null,
      color: null,
      storage: null
    };
  
    if (query.includes("sasta") || query.includes("cheap")) {
      intent.isCheap = true;
    }
  
    if (query.includes("latest") || query.includes("new")) {
      intent.isLatest = true;
    }
  
    // price intent (e.g. 50000, 50k)
    const priceMatch = query.match(/(\d+)\s?k/);
    if (priceMatch) {
      intent.maxPrice = parseInt(priceMatch[1]) * 1000;
    }
  
    const exactPrice = query.match(/\b\d{4,6}\b/);
    if (exactPrice) {
      intent.maxPrice = parseInt(exactPrice[0]);
    }
  
    // color intent
    const colors = ["red", "black", "blue", "white", "green"];
    for (const c of colors) {
      if (query.includes(c)) {
        intent.color = c;
        break;
      }
    }
  
    // storage intent
    const storageMatch = query.match(/(\d+)\s?gb/);
    if (storageMatch) {
      intent.storage = storageMatch[1] + "gb";
    }
  
    return intent;
  };
  
  const calculateScore = (product, intent, queryTokens) => {
    let score = 0;
  
    // 1. Query match score
    const text = `${product.title} ${product.description}`.toLowerCase();
    queryTokens.forEach(token => {
      if (text.includes(token)) score += 2;
    });
  
    // 2. Rating score
    score += (product.rating || 0) * 2;
  
    // 3. Price score
    if (intent.isCheap && product.price) {
      score += Math.max(0, 50000 - product.price) / 10000;
    }
  
    if (intent.maxPrice && product.price <= intent.maxPrice) {
      score += 5;
    }
  
    // 4. Popularity score
    score += Math.log((product.unitsSold || 1) + 1);
  
    // 5. Stock availability
    if (product.stock > 0) score += 3;
  
    // 6. Metadata matching
    if (intent.color && product.metadata?.color === intent.color) {
      score += 4;
    }
  
    if (intent.storage && product.metadata?.storage === intent.storage) {
      score += 4;
    }
  
    return score;
  };

  const filterCandidates = (products, query) => {
    let filtered = products;
  
    // Brand filtering
    if (query.includes("iphone") || query.includes("apple")) {
      filtered = filtered.filter(p => p.brand === "apple");
    }
  
    if (query.includes("samsung")) {
      filtered = filtered.filter(p => p.brand === "samsung");
    }
  
    // Category filtering
    if (
      query.includes("cover") ||
      query.includes("case") ||
      query.includes("charger") ||
      query.includes("accessory")
    ) {
      filtered = filtered.filter(p => p.category === "accessory");
    } else {
      // default to mobiles for phone-related queries
      filtered = filtered.filter(p => p.category === "mobile");
    }
  
    return filtered;
  };
  
  
  
  const rankProducts = (products, rawQuery) => {
    const normalizedQuery = normalizeText(rawQuery);
    const intent = extractIntent(normalizedQuery);
    const tokens = normalizedQuery.split(" ");
  
    const filteredProducts = filterCandidates(products, normalizedQuery);
  
    return filteredProducts
      .map(product => ({
        product,
        score: calculateScore(product, intent, tokens)
      }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.product);
  };
  
  
module.exports = {
    rankProducts
  };
  