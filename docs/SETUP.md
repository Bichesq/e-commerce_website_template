# Setup Guide

Complete guide to setting up the E-Commerce Website Template application.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20.0 or higher
- **PostgreSQL** 15.0 or higher
- **npm** 10.0+ or **pnpm** 8.0+
- **Git**

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-repo/gold-store-app.git
cd gold-store-app
```

## Step 2: Install Dependencies

```bash
npm install
```

Or with pnpm:

```bash
pnpm install
```

## Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# ===========================================
# DATABASE
# ===========================================
DATABASE_URL="postgresql://username:password@localhost:5432/gold_store"

# ===========================================
# AUTHENTICATION
# ===========================================
# Generate with: openssl rand -base64 32
AUTH_SECRET="your-super-secret-key-minimum-32-characters"
AUTH_URL="http://localhost:3000"

# Google OAuth (Optional)
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# ===========================================
# PAYMENT (Razorpay)
# ===========================================
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_xxxxxxxxxx"
RAZORPAY_KEY_SECRET="your-razorpay-key-secret"
RAZORPAY_WEBHOOK_SECRET="your-webhook-secret"

# ===========================================
# APP SETTINGS
# ===========================================
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Step 4: Set Up the Database

### Create PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE gold_store;

# Create user (optional)
CREATE USER gold_store_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE gold_store TO gold_store_user;

# Exit
\q
```

### Push Database Schema

```bash
npm run db:push
```

This creates all tables defined in `prisma/schema.prisma`.

### Seed the Database

```bash
npm run db:seed
```

This populates the database with:
- Admin user (admin@goldstore.com / Admin123!)
- Sample product types and categories
- Sample products
- Sample coupons

## Step 5: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 6: Access Different Panels

| Panel | URL | Default Credentials |
|-------|-----|---------------------|
| Storefront | http://localhost:3000 | Register new account |
| Admin Panel | http://localhost:3000/admin | admin@goldstore.com / Admin123! |
| Vendor Dashboard | http://localhost:3000/vendor | Create via admin panel |

## Setting Up Razorpay

### 1. Create Razorpay Account

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Sign up for an account
3. Complete KYC (for production)

### 2. Get API Keys

1. Go to Settings → API Keys
2. Generate Test Keys for development
3. Copy Key ID and Key Secret

### 3. Configure Webhook (Optional)

1. Go to Settings → Webhooks
2. Add new webhook URL: `https://your-domain.com/api/payment/webhook`
3. Select events: `payment.captured`, `payment.failed`
4. Copy webhook secret

## Setting Up Google OAuth

### 1. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project
3. Enable Google+ API

### 2. Configure OAuth Consent Screen

1. Go to APIs & Services → OAuth consent screen
2. Select External
3. Fill in app name, email, etc.

### 3. Create OAuth Credentials

1. Go to APIs & Services → Credentials
2. Create OAuth 2.0 Client ID
3. Application type: Web application
4. Add Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

## Common Issues

### Database Connection Error

```
Error: Can't reach database server
```

**Solution:** Ensure PostgreSQL is running and DATABASE_URL is correct.

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Start PostgreSQL
sudo systemctl start postgresql
```

### Prisma Schema Sync

```
Error: The database schema is not in sync
```

**Solution:** Push schema changes:

```bash
npm run db:push
```

### Port Already in Use

```
Error: Port 3000 is already in use
```

**Solution:** Use a different port:

```bash
npm run dev -- -p 3001
```

### Authentication Errors

If login fails, ensure:
1. `AUTH_SECRET` is set and at least 32 characters
2. `AUTH_URL` matches your app URL
3. Database is seeded with users

## Production Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

### Environment Variables for Production

Update these values for production:

```env
AUTH_URL="https://your-production-domain.com"
NEXT_PUBLIC_APP_URL="https://your-production-domain.com"
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_live_xxxxxxxxxx"
```

### Database Migration

For production, use migrations instead of db push:

```bash
npx prisma migrate deploy
```

## Recommended Tools

- **Prisma Studio** - Visual database browser
  ```bash
  npm run db:studio
  ```

- **pgAdmin** - PostgreSQL management GUI

- **Postman/Insomnia** - API testing

## Next Steps

1. [Customize the theme](./CUSTOMIZATION.md)
2. [Add products](./ADMIN_GUIDE.md)
3. [Configure payment settings](./PAYMENT_SETUP.md)
4. [Deploy to production](./DEPLOYMENT.md)
