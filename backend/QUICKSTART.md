# 🚀 Quick Start Guide

## Install Dependencies
```bash
npm install
```

## Setup Environment
```bash
cp .env.example .env
# Edit .env with your PostgreSQL connection string
```

## Initialize Database
```bash
npm run db:push    # Create tables
npm run db:seed    # Add categories
```

## Run Development Server
```bash
npm run dev
```

Server runs at: `http://localhost:5000`

## Test the API

### 1. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "lat": 27.7172,
    "lng": 85.3240
  }' \
  -c cookies.txt
```

### 2. Create a Product (uses the cookie from registration)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "title": "iPhone 13 Pro",
    "description": "Great condition",
    "price": 120000,
    "condition": "LIKE_NEW",
    "images": ["https://example.com/img1.jpg"],
    "categoryId": "GET_FROM_DB_SEED",
    "city": "Kathmandu"
  }'
```

### 3. Get All Products
```bash
curl http://localhost:5000/api/products
```

## View Database
```bash
npm run db:studio
```

---

**Need Help?** Check the full README.md for detailed documentation.