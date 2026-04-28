# Secondary Market Platform API

A production-ready backend for a secondary marketplace (like Hamrobazaar/OLX) built with **Node.js**, **Express**, **TypeScript**, **Prisma**, and **PostgreSQL**.

---

## 🏗️ Architecture

```
secondary-market/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed script for categories
├── src/
│   ├── config/
│   │   ├── db.ts              # Prisma client singleton
│   │   └── env.ts             # Environment validation
│   ├── controllers/
│   │   ├── auth.controller.ts # Auth request handlers
│   │   └── product.controller.ts
│   ├── middlewares/
│   │   ├── errorHandler.ts    # Global error handling
│   │   ├── protect.ts         # JWT authentication guard
│   │   ├── validate.ts        # Zod validation middleware
│   │   └── validate.schemas.ts # Zod schemas
│   ├── routes/
│   │   ├── auth.routes.ts     # /api/auth routes
│   │   └── product.routes.ts  # /api/products routes
│   ├── services/
│   │   ├── auth.service.ts    # Auth business logic
│   │   └── product.service.ts # Product business logic
│   ├── app.ts                 # Express app setup
│   └── index.ts               # Server entry point
├── .env.example
├── package.json
└── tsconfig.json
```

---

## ✨ Features

### Authentication
- ✅ **Register** with email, password, and optional location (lat/lng)
- ✅ **Login** with credentials
- ✅ **JWT stored in httpOnly cookies** (XSS-safe)
- ✅ **Protected routes** using the `protect` middleware
- ✅ CORS configured for frontend (localhost:3000)

### Products
- ✅ **Create listings** with title, description, price, condition, images, category, and location
- ✅ **Fetch all listings** with filtering (category, city, price range) and pagination
- ✅ Only authenticated users can create listings

### Security
- ✅ Password hashing with `bcryptjs`
- ✅ JWT verification on protected routes
- ✅ Zod validation on all input
- ✅ Global error handler for async errors
- ✅ CORS with `credentials: true`

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **PostgreSQL** (local or cloud instance)

### 1. Clone & Install
```bash
cd secondary-market
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and update:

```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/secondary_market"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV=development
FRONTEND_URL="http://localhost:3000"
```

### 3. Setup Database
```bash
# Push schema to database
npm run db:push

# Seed categories
npm run db:seed

# (Optional) Open Prisma Studio to inspect data
npm run db:studio
```

### 4. Start Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm run build
npm start
```

Server runs on `http://localhost:5000`

---

## 📡 API Endpoints

### Auth Routes (`/api/auth`)

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123",
  "phone": "+977-9812345678",  // optional
  "lat": 27.7172,              // optional
  "lng": 85.3240               // optional
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

#### Get Current User (Protected)
```http
GET /api/auth/me
Cookie: token=<jwt_token>
```

#### Logout
```http
POST /api/auth/logout
```

---

### Product Routes (`/api/products`)

#### Create Listing (Protected)
```http
POST /api/products
Cookie: token=<jwt_token>
Content-Type: application/json

{
  "title": "iPhone 13 Pro Max",
  "description": "Excellent condition, barely used",
  "price": 135000,
  "condition": "LIKE_NEW",
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ],
  "categoryId": "cuid_of_category",
  "lat": 27.7172,    // optional
  "lng": 85.3240,    // optional
  "city": "Kathmandu" // optional
}
```

**Condition Enum:** `NEW`, `LIKE_NEW`, `GOOD`, `FAIR`, `POOR`

#### Get All Listings (Public)
```http
GET /api/products?categoryId=xyz&city=Kathmandu&minPrice=1000&maxPrice=50000&page=1&limit=20
```

**Query Parameters:**
- `categoryId` (string) - Filter by category
- `city` (string) - Case-insensitive search
- `minPrice` (number)
- `maxPrice` (number)
- `page` (number, default: 1)
- `limit` (number, default: 20)

**Response:**
```json
{
  "success": true,
  "products": [...],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

---

## 🗄️ Database Schema

### User
- `id`, `name`, `email`, `password` (hashed), `phone`, `avatar`
- `lat`, `lng` (user's approximate location)
- `createdAt`, `updatedAt`

### Category
- `id`, `name`, `slug`, `icon`

### Product
- `id`, `title`, `description`, `price`, `condition` (enum)
- `images[]` (array of URLs)
- `lat`, `lng`, `city` (listing location)
- `isActive` (soft delete)
- Relations: `seller` (User), `category` (Category)
- `createdAt`, `updatedAt`

---

## 🔒 Security Notes

1. **httpOnly Cookies**: JWT is stored in cookies with `httpOnly: true` to prevent XSS attacks.
2. **CORS**: Only allows requests from `FRONTEND_URL` with credentials.
3. **Password Hashing**: Uses bcrypt with cost factor 12.
4. **Input Validation**: All requests validated with Zod before processing.
5. **Error Handling**: No sensitive info leaked in production errors.

---

## 🛠️ Development Tips

### Run Tests (after writing tests)
```bash
npm test
```

### Database Migrations
When changing the schema:
```bash
npx prisma migrate dev --name your_migration_name
```

### View Database
```bash
npm run db:studio
```

### Type Safety
TypeScript is strictly configured. Fix all type errors before deployment.

---

## 📦 Tech Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL + Prisma ORM
- **Validation:** Zod
- **Auth:** JWT + bcryptjs
- **Security:** CORS, httpOnly cookies

---

## 🚧 Next Steps

Consider adding:
- [ ] File upload for product images (Cloudinary/AWS S3)
- [ ] Search with full-text search (PostgreSQL `tsvector`)
- [ ] Real-time chat between buyers/sellers (Socket.io)
- [ ] Email verification (Nodemailer)
- [ ] Rate limiting (express-rate-limit)
- [ ] Admin panel for moderation
- [ ] Geospatial queries (find products near me)
- [ ] Payment integration (Khalti/eSewa)

---

## 📄 License

MIT