# Product Search & Ranking Microservice

## Overview
This project implements a backend microservice for searching and ranking products
for an e-commerce platform targeting Tier-2 and Tier-3 cities in India.

The focus of this assignment is **search relevance and ranking logic**, not UI.
The service exposes REST APIs that can be consumed by any frontend or mobile app.

---

## Problem Statement
Given a large catalog of electronic products (mobiles, accessories, etc.),
design a system that:
- Accepts free-text user queries
- Understands user intent (price, brand, attributes)
- Ranks products by relevance
- Returns fast and meaningful results

Example queries:
- `latest iphone`
- `sasta iphone`
- `iphone 16 red`
- `iphone 50k`
- `iphone cover`

---

## Tech Stack
- Node.js
- Express.js (v4)
- In-memory datastore (as per assignment requirement)

No UI or frontend framework is included, as the assignment focuses on backend APIs.

---

## Architecture Overview

Controller → Service → Ranking Engine → In-memory Store


- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic
- **Ranking Service**: Handles query understanding and scoring
- **Data Store**: In-memory product catalog

This separation ensures clean, maintainable, and testable code.

---

## Data Strategy

### Product Storage
- Products are stored **in-memory**, as explicitly allowed by the assignment.
- A seed script generates **1000+ realistic synthetic products** at server startup.

### Why synthetic data?
- Scraping real websites is fragile and time-consuming under a 24-hour constraint
- Ranking behavior does not depend on real SKUs
- Synthetic data allows focusing on **ranking correctness and performance**

The system is designed such that the in-memory store can be replaced by MongoDB
with minimal changes.

---

## Search & Ranking Design

### Search Pipeline
User Query
↓
Text Normalization
↓
Intent Extraction
↓
Candidate Filtering
↓
Scoring
↓
Sorted Results


---

### Intent Detection (Rule-Based)
The system detects intent using lightweight rules:
- **Price intent**: `sasta`, `cheap`, `50k`, numeric values
- **Brand intent**: `iphone`, `samsung`
- **Category intent**: `cover`, `charger`, `accessory`
- **Attribute intent**: `color`, `storage`

This approach is:
- Fast (O(n))
- Explainable
- Suitable for Tier-2/Tier-3 usage patterns

---

### Candidate Filtering
Before ranking, the product set is narrowed using:
- Brand filtering (e.g., `iphone` → Apple products)
- Category filtering (mobile vs accessory)

This prevents irrelevant products from dominating results.

---

### Ranking Factors
Each product is scored using multiple signals:
- Query match (title + description)
- Price sensitivity
- Rating
- Units sold (popularity)
- Stock availability
- Metadata match (color, storage)

The final ranking is a weighted combination of these factors.

---

## Handling Typos
This system does **not implement full spell correction**.

Reasoning:
- Handling all typos reliably requires NLP or edit-distance algorithms
- This was intentionally avoided to keep latency low and logic explainable
- The system focuses on **common user intent**, not perfect linguistic accuracy

This trade-off is documented and can be improved in future iterations.

---

## APIs

### Create Product
`POST /api/v1/product`


### Update Product Metadata
`PUT /api/v1/product/meta-data`


### Search Products
`GET /api/v1/search/product?query=`

---

## Performance
- In-memory search ensures sub-1000ms response times
- Ranking is linear with respect to catalog size
- No blocking I/O during search

---

## Error Handling
- Graceful handling of missing inputs
- Clear HTTP status codes
- Safe fallbacks in search logic

---

## How to Run
```bash
npm install
npm run dev
```

Server runs on: `http://localhost:3000/`


---

## Testing
The service can be tested using Postman or browser by calling:
- `/health`
- `/api/v1/product`
- `/api/v1/search/product`

---

## Future Improvements
- Full typo correction using edit-distance
- Personalized ranking
- MongoDB-backed storage
- Caching popular queries
- Language-aware query parsing

---

## Notes
This project prioritizes:
- Correctness
- Explainability
- Performance
- Clean engineering practices

over UI or infrastructure complexity.

