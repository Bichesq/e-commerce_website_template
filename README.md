# E-Commerce Website Template

A modern, feature-rich e-commerce template built with Next.js 16, TypeScript, Prisma, and Tailwind CSS. Designed for jewelry and luxury goods stores with multi-vendor support.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Prisma](https://img.shields.io/badge/Prisma-7.0-2D3748)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC)

## ✨ Features

### 🛒 Storefront
- **Product Catalog** - Advanced filtering, search, and sorting
- **Shopping Cart** - Persistent cart with stock validation
- **Checkout** - Multi-step checkout with address management
- **User Accounts** - Profile, orders, addresses, wishlists

### 👨‍💼 Admin Panel
- **Dashboard** - Real-time stats, revenue charts, alerts
- **Products** - CRUD with dynamic attributes by product type
- **Categories** - Hierarchical category management
- **Orders** - Status tracking, inventory management
- **Inventory** - Stock levels, low stock alerts
- **Coupons** - Percentage, fixed, and free shipping discounts
- **Customers** - User management with role-based access

### 🏪 Multi-Vendor
- **Vendor Dashboard** - Sales stats, earnings, payouts
- **Product Management** - Vendors manage their own products
- **Order Tracking** - Commission-based order management
- **Payouts** - Automatic payout calculation and requests

### 💳 Payments
- **Razorpay Integration** - UPI, Cards, Netbanking, Wallets
- **Payment Verification** - Secure signature validation
- **Order Status** - Automatic status updates on payment

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/e-commerce_website_template.git
cd e-commerce_website_template

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Push database schema
npm run db:push

# Seed the database
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the storefront.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (storefront)/      # Customer-facing pages
│   ├── admin/             # Admin panel pages
│   ├── vendor/            # Vendor dashboard pages
│   └── api/               # API routes
├── components/
│   ├── ui/                # Reusable UI components
│   ├── admin/             # Admin-specific components
│   └── storefront/        # Storefront components
├── config/                # App configuration
├── lib/                   # Utilities and helpers
├── types/                 # TypeScript types
└── styles/                # Global styles
```

## ⚙️ Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/gold_store"

# Authentication
AUTH_SECRET="your-auth-secret-min-32-chars"
AUTH_URL="http://localhost:3000"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_xxxxx"
RAZORPAY_KEY_SECRET="your-key-secret"
RAZORPAY_WEBHOOK_SECRET="your-webhook-secret"
```

## 🗄️ Database Schema

The schema includes:

| Model | Description |
|-------|-------------|
| User | Customers, vendors, admins |
| Vendor | Multi-vendor store profiles |
| Product | Dynamic attributes, variants |
| Category | Hierarchical categories |
| Order | Orders with items, payments |
| Cart | Shopping cart with items |
| Inventory | Stock tracking |
| Coupon | Discount codes |
| Payment | Payment records |
| VendorPayout | Vendor earnings |

## 📡 API Endpoints

### Products
- `GET /api/products` - List products with filters
- `POST /api/products` - Create product (Admin)
- `GET /api/products/[slug]` - Get product details
- `PUT /api/products/[slug]` - Update product (Admin)
- `DELETE /api/products/[slug]` - Archive product (Admin)

### Categories
- `GET /api/categories` - List categories (hierarchical)
- `POST /api/categories` - Create category (Admin)

### Orders
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `GET /api/orders/[id]` - Get order details
- `PUT /api/orders/[id]` - Update order status (Admin)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add item
- `PUT /api/cart` - Update quantity
- `DELETE /api/cart` - Remove item

### Payments
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/verify` - Verify payment

### User
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/addresses` - List addresses
- `POST /api/user/addresses` - Add address

### Vendor
- `GET /api/vendor/stats` - Dashboard stats
- `GET /api/vendor/products` - List vendor products
- `POST /api/vendor/products` - Create product
- `GET /api/vendor/orders` - List vendor orders
- `GET /api/vendor/payouts` - Payout history
- `POST /api/vendor/payouts` - Request payout

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/inventory` - Inventory list
- `PUT /api/inventory` - Adjust stock
- `GET /api/coupons` - List coupons
- `POST /api/coupons` - Create coupon
- `POST /api/coupons/validate` - Validate coupon

## 🎨 Customization

### Theme Colors
Edit `src/app/globals.css` to customize the color scheme:

```css
:root {
  --color-primary: #d4af37;    /* Gold */
  --color-secondary: #1a1a1a;  /* Black */
  --color-accent: #f5f5dc;     /* Beige */
}
```

### Site Configuration
Edit `src/config/site.config.ts`:

```typescript
export const siteConfig = {
  name: "Your Store Name",
  description: "Your store description",
  currency: "INR",
  currencySymbol: "₹",
};
```

## 🔐 Authentication

Built-in authentication with:
- Email/Password with bcrypt hashing
- Google OAuth integration
- Role-based access (Customer, Vendor, Admin, Super Admin)
- Protected routes with middleware

## 📱 Responsive Design

- Mobile-first approach
- Responsive navigation
- Touch-friendly interfaces
- Optimized for all screen sizes

## 🛠️ Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

---

Built with ❤️ using Next.js, Prisma, and Tailwind CSS
