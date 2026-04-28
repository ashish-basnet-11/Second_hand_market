# 📁 Frontend Folder Structure

```
secondary-market-frontend/
│
├── 📄 Configuration Files
│   ├── .env.local.example       # Environment variables template
│   ├── .gitignore              # Git ignore rules
│   ├── package.json            # Dependencies and scripts
│   ├── tsconfig.json           # TypeScript configuration
│   ├── next.config.js          # Next.js configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   └── eslint.config.js        # ESLint rules
│
├── 📁 app/                     # Next.js 14 App Router
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page (/)
│   ├── globals.css             # Global styles + Tailwind
│   │
│   ├── auth/                   # Authentication pages
│   │   ├── login/
│   │   │   └── page.tsx        # Login page
│   │   └── register/
│   │       └── page.tsx        # Register page
│   │
│   ├── products/               # Product pages
│   │   ├── page.tsx            # All products (/products)
│   │   ├── [id]/
│   │   │   └── page.tsx        # Product detail (/products/[id])
│   │   └── create/
│   │       └── page.tsx        # Create listing (/products/create)
│   │
│   └── profile/
│       └── page.tsx            # User profile
│
├── 📁 components/              # React components
│   │
│   ├── ui/                     # Reusable UI primitives
│   │   ├── Button.tsx          # ✅ Created
│   │   ├── Input.tsx           # ✅ Created
│   │   ├── Textarea.tsx        # ✅ Created
│   │   ├── Select.tsx          # ✅ Created
│   │   ├── Card.tsx            # TODO
│   │   ├── Badge.tsx           # TODO
│   │   ├── Modal.tsx           # TODO
│   │   └── Spinner.tsx         # TODO
│   │
│   ├── map/                    # Map components
│   │   ├── MapPicker.tsx       # TODO - Location picker for create listing
│   │   ├── MapView.tsx         # TODO - Display product location
│   │   └── MapMarker.tsx       # TODO - Custom map marker
│   │
│   ├── product/                # Product-related components
│   │   ├── ProductCard.tsx     # TODO - Product grid item
│   │   ├── ProductGrid.tsx     # TODO - Grid of products
│   │   ├── ProductDetail.tsx   # TODO - Full product view
│   │   ├── ProductForm.tsx     # TODO - Create/edit product form
│   │   └── ProductFilters.tsx  # TODO - Category/price filters
│   │
│   ├── auth/                   # Auth-related components
│   │   ├── LoginForm.tsx       # TODO
│   │   ├── RegisterForm.tsx    # TODO
│   │   └── ProtectedRoute.tsx  # TODO - Route guard
│   │
│   └── layout/                 # Layout components
│       ├── Navbar.tsx          # TODO - Main navigation
│       ├── Footer.tsx          # TODO
│       └── Container.tsx       # TODO - Max-width wrapper
│
├── 📁 lib/                     # Utilities and helpers
│   ├── api.ts                  # ✅ Axios instance
│   ├── store.ts                # ✅ Zustand auth store
│   ├── validations.ts          # ✅ Zod schemas
│   └── utils.ts                # ✅ Helper functions
│
├── 📁 types/                   # TypeScript definitions
│   └── index.ts                # ✅ API types (User, Product, etc.)
│
├── 📁 hooks/                   # Custom React hooks (TODO)
│   ├── useAuth.ts              # Auth helpers
│   ├── useProducts.ts          # Product fetching
│   └── useGeolocation.ts       # Browser geolocation
│
└── 📁 public/                  # Static assets
    ├── images/
    ├── icons/
    └── favicon.ico
```

## 🎯 Current Status

### ✅ Completed (Core Setup)
- Project configuration (Next.js, TypeScript, Tailwind)
- API client with httpOnly cookie support
- Type definitions for all models
- Auth state management (Zustand)
- Form validation schemas (Zod)
- Reusable UI components (Button, Input, Textarea, Select)
- Utility functions (formatting, etc.)

### 🚧 TODO (Components & Pages)
- Map components (Leaflet integration)
- Product components (Card, Grid, Detail, Form)
- Auth forms (Login, Register)
- Layout components (Navbar, Footer)
- All pages (Home, Products, Create, Detail, Profile)
- Custom hooks for data fetching

## 📊 Component Hierarchy

```
App
├── Navbar
│   ├── Logo
│   ├── SearchBar
│   └── UserMenu (if authenticated)
│
├── Home Page (/)
│   ├── Hero Section
│   ├── CategoryGrid
│   └── ProductGrid
│       └── ProductCard (repeating)
│
├── Products Page (/products)
│   ├── ProductFilters
│   │   ├── CategoryFilter
│   │   ├── PriceRangeFilter
│   │   └── LocationFilter
│   └── ProductGrid
│
├── Product Detail (/products/[id])
│   ├── ImageGallery
│   ├── ProductInfo
│   ├── SellerInfo
│   └── MapView (product location)
│
├── Create Product (/products/create)
│   ├── ProductForm
│   │   ├── BasicInfo (title, description)
│   │   ├── PriceCondition
│   │   ├── ImageUpload
│   │   ├── CategorySelect
│   │   └── MapPicker (location)
│   └── Preview
│
├── Auth Pages (/auth/login, /auth/register)
│   ├── LoginForm
│   └── RegisterForm
│
└── Footer
```

## 🔐 Security Architecture

```
Browser Request
    ↓
Next.js API Route (optional middleware)
    ↓
Axios with withCredentials: true
    ↓
Backend receives httpOnly cookie
    ↓
JWT verified
    ↓
Response + Set-Cookie header
    ↓
Browser stores cookie (httpOnly, secure)
```

## 🗺️ Map Integration Flow

```
Create Product Page
    ↓
MapPicker Component
    ↓
OpenStreetMap + Leaflet
    ↓
User clicks on map
    ↓
Capture lat/lng coordinates
    ↓
Reverse geocoding (optional - get city name)
    ↓
Store in form state
    ↓
Submit with product data
```

## 📦 Build Output

After running `npm run build`:

```
.next/                          # Next.js build output
├── static/                     # Static assets
├── server/                     # Server-side code
└── cache/                      # Build cache
```


🗂️ Detailed File Breakdown

📁 app/ (5 files)

app/
├── layout.tsx          → Root layout, includes Leaflet CSS, wraps all pages
├── page.tsx            → Home page with hero, categories, recent products
├── globals.css         → Global styles, Tailwind imports, custom CSS
├── auth/
│   ├── login/
│   │   └── page.tsx    → Login page, uses LoginForm component
│   └── register/
│       └── page.tsx    → Register page, uses RegisterForm component
└── products/
    ├── page.tsx        → Browse products, filtering, pagination
    ├── [id]/
    │   └── page.tsx    → Product detail, image gallery, map view
    └── create/
        └── page.tsx    → Create listing, form with MapPicker

📁 components/ui/ (8 files)

components/ui/
├── Button.tsx          → Variants: primary, secondary, outline, ghost, danger
│                         Sizes: sm, md, lg
│                         Props: isLoading, disabled
│
├── Input.tsx           → Text input with label, error message
│                         Types: text, email, password, number, tel
│
├── Textarea.tsx        → Multi-line input with label, error
│                         Auto-resize option
│
├── Select.tsx          → Dropdown with label, error
│                         Options prop: {value, label}[]
│
├── Card.tsx            → Container with variants: default, bordered, elevated
│                         Sub-components: CardHeader, CardContent, CardFooter
│
├── Badge.tsx           → Small status indicator
│                         Variants: default, success, warning, danger, info
│
├── Modal.tsx           → Overlay dialog with backdrop
│                         Features: ESC to close, click outside to close
│                         Props: isOpen, onClose, title, size
│
└── Spinner.tsx         → Loading spinner
                          Sizes: sm, md, lg
                          Also exports: LoadingPage (full-page loader)

📁 components/map/ (2 files)

components/map/
├── MapPicker.tsx       → Interactive Leaflet map
│                         Features: Click to select location
│                         Props: onLocationSelect(lat, lng)
│                                initialLat, initialLng
│                         Default center: Kathmandu (27.7172, 85.324)
│
└── MapView.tsx         → Display-only map
                          Features: Shows product location, non-editable
                          Props: lat, lng, title, height
                          Default zoom: 15

📁 components/product/ (2 files)

components/product/
├── ProductCard.tsx     → Product display card
│                         Shows: image, title, description, price,
│                                condition badge, location, category, date
│                         Hover effects: shadow, image zoom
│                         Links to: /products/[id]
│
└── ProductGrid.tsx     → Responsive grid layout
                          Grid: 1 col (mobile) → 4 cols (desktop)
                          Empty state: Shows message when no products
                          Props: products[], emptyMessage

📁 components/auth/ (2 files)

components/auth/
├── LoginForm.tsx       → Login form with validation
│                         Fields: email, password
│                         Features: Error handling, loading state
│                         On success: Saves user to Zustand, redirects to /
│
└── RegisterForm.tsx    → Register form with validation
                          Fields: name, email, password, phone (optional)
                          Features: Error handling, loading state
                          On success: Saves user to Zustand, redirects to /

📁 components/layout/ (3 files)

components/layout/
├── Navbar.tsx          → Main navigation
│                         Left: Logo
│                         Center: Browse, Sell Item (if auth)
│                         Right: Login/Signup OR User avatar + Logout
│                         Sticky positioning
│
├── Footer.tsx          → Site footer
│                         Sections: Brand, Quick Links, Categories, Support
│                         Bottom bar: Copyright, legal links
│
└── Container.tsx       → Max-width wrapper
                          Sizes: sm, md, lg, xl, full
                          Responsive padding

📁 lib/ (4 files)

lib/
├── api.ts              → Axios instance
│                         Base URL: process.env.NEXT_PUBLIC_API_URL
│                         withCredentials: true (sends cookies)
│                         Interceptor: 401 → redirect to /auth/login
│
├── store.ts            → Zustand state management
│                         State: user, isAuthenticated
│                         Actions: setUser, logout
│                         Persisted to localStorage
│
├── validations.ts      → Zod schemas
│                         Schemas: register, login, createProduct
│                         Exported types: RegisterInput, LoginInput, etc.
│
└── utils.ts            → Helper functions
                          - cn() - Merge Tailwind classes
                          - formatPrice() - Format NPR currency
                          - formatDate() - Format dates
                          - formatCondition() - Format product condition
                          - getInitials() - Get user initials
                          - truncate() - Truncate text

📁 hooks/ (3 files)

hooks/
├── useAuth.ts          → Auth helpers
│                         Returns: user, isAuthenticated, logout, requireAuth
│                         Auto-fetches current user on mount
│
├── useProducts.ts      → Product fetching
│                         Options: categoryId, city, price range, pagination
│                         Returns: products, loading, error, pagination, refetch
│
└── useGeolocation.ts   → Browser geolocation
                          Returns: lat, lng, loading, error, getCurrentLocation
                          Uses: navigator.geolocation API

📁 types/ (1 file)

types/
└── index.ts            → All TypeScript types
                          - Condition (enum)
                          - User
                          - Category
                          - Product
                          - ProductsResponse
                          - AuthResponse
                          - ApiError