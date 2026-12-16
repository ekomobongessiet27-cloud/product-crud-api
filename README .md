# Product CRUD API

Simple REST API built with Node.js + Express.
Data is stored in-memory (array).

## How to Run
npm install
npm start
Server runs on http://localhost:3000

## Endpoints
- POST /api/products - Create product
- GET /api/products - Get all products
- GET /api/products/:id - Get one product
- PUT /api/products/:id - Update product
- DELETE /api/products/:id - Delete product

## Example Product
{
  "name": "iPhone 13",
  "price": 450000,
  "description": "UK used"
}