# Using This Template for Client Projects

A comprehensive guide for using the E-Commerce Website Template to create websites for your clients efficiently.

## Overview

This template is designed to be a reusable foundation for e-commerce projects. With proper customization, you can deliver a fully functional store to clients in 1-2 weeks.

---

## Quick Start Workflow

### 1. Clone & Initialize for Each Client

```bash
# For each new client, copy the template
cp -r gold-store-app client-name-store
cd client-name-store

# Initialize fresh git repository
rm -rf .git
git init
git add .
git commit -m "Initial commit from template"
```

### 2. Brand Customization (30 minutes)

Edit `src/config/site.config.ts`:

```typescript
export const siteConfig = {
  name: "Client's Store Name",
  description: "Client's business description",
  url: "https://clientstore.com",
  logo: "/images/client-logo.svg",
  contact: {
    email: "support@clientstore.com",
    phone: "+91 XXXXX XXXXX",
    address: "Client's business address",
  },
  social: {
    instagram: "https://instagram.com/clientstore",
    facebook: "https://facebook.com/clientstore",
  },
};
```

Edit `src/app/globals.css` for brand colors:

```css
:root {
  --color-primary: #client-brand-color;
  --color-secondary: #secondary-color;
  --color-accent: #accent-color;
}
```

### 3. Product Type Configuration (1-2 hours)

Each client may sell different products. Edit `src/config/product.config.ts` to match their inventory:

| Client Type | Example Attributes |
|-------------|-------------------|
| **Jewelry Store** | Purity, Weight, Stone Type, Hallmark, Certification |
| **Clothing Store** | Size, Color, Material, Brand, Gender |
| **Electronics** | RAM, Storage, Warranty, Brand, Model |
| **Furniture** | Dimensions, Material, Assembly Required, Color |
| **Cosmetics** | Skin Type, Ingredients, Volume, Expiry |

Update the seed file `prisma/seed.ts` with appropriate product types and attributes.

### 4. Database Setup (15 minutes)

```bash
# Create client's database
createdb client_store_db

# Update .env.local with client's database
DATABASE_URL="postgresql://user:password@localhost:5432/client_store_db"

# Push schema to database
npm run db:push

# Seed with sample data (optional)
npm run db:seed
```

### 5. Payment Integration (30 minutes)

Get client's Razorpay credentials from their dashboard:

1. Client creates account at [razorpay.com](https://razorpay.com)
2. Completes KYC verification
3. Generates API keys
4. Provides keys to you

Update `.env.local`:

```env
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_live_clientkeyid"
RAZORPAY_KEY_SECRET="client_key_secret"
RAZORPAY_WEBHOOK_SECRET="webhook_secret"
```

### 6. Authentication Setup

Generate a secure auth secret:

```bash
openssl rand -base64 32
```

Update `.env.local`:

```env
AUTH_SECRET="generated-secret-here"
AUTH_URL="https://clientstore.com"
```

---

## Deployment Options

| Platform | Best For | Estimated Cost | Pros |
|----------|----------|----------------|------|
| **Vercel** | Quick deployment | Free - $20/mo | Easy setup, auto-scaling |
| **Railway** | All-in-one | $5-20/mo | Includes database |
| **DigitalOcean** | Full control | $12-24/mo | Flexible configuration |
| **AWS** | Enterprise | Variable | Maximum scalability |
| **Hostinger VPS** | Budget | $5-15/mo | Good for India |

### Vercel Deployment (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Connect custom domain
```

### Database Hosting Options

| Provider | Free Tier | Paid Plans |
|----------|-----------|------------|
| **Supabase** | 500MB | $25/mo |
| **PlanetScale** | 1GB | $29/mo |
| **Neon** | 512MB | $19/mo |
| **Railway** | None | $5/mo |

---

## Client Delivery Timeline

```
Week 1: Discovery & Setup
├── Day 1-2: Understand client requirements
├── Day 3: Clone template, setup branding
├── Day 4: Configure product types and categories
└── Day 5: Set up database, add sample products

Week 2: Content & Testing
├── Day 1-2: Client adds products via admin panel
├── Day 3: Configure shipping & payment settings
├── Day 4: Test complete checkout flow
└── Day 5: Mobile responsiveness & final testing

Week 3: Launch
├── Day 1: Deploy to production
├── Day 2: Connect custom domain + SSL
├── Day 3: Final testing on production
├── Day 4: Hand over admin credentials
└── Day 5: Training session for client
```

---

## Pricing Guide

### Suggested Pricing Structure

| Service | Price Range (INR) |
|---------|-------------------|
| **Basic Setup** | ₹25,000 - ₹40,000 |
| Branding customization | Included |
| Product type configuration | Included |
| Database setup | Included |
| Payment integration | Included |
| Basic deployment | Included |

| **Add-on Features** | Price (INR) |
|---------------------|-------------|
| Multi-vendor marketplace | +₹15,000 - ₹25,000 |
| Custom checkout flow | +₹10,000 - ₹15,000 |
| Email notifications | +₹5,000 - ₹8,000 |
| SMS notifications | +₹5,000 - ₹8,000 |
| Custom reporting | +₹8,000 - ₹12,000 |
| Mobile app (React Native) | +₹50,000 - ₹80,000 |

| **Ongoing Services** | Price (INR/month) |
|----------------------|-------------------|
| Monthly maintenance | ₹5,000 - ₹10,000 |
| Hosting management | ₹2,000 - ₹5,000 |
| Feature updates | ₹5,000 - ₹15,000 |
| Priority support | ₹3,000 - ₹8,000 |

---

## Client Onboarding Checklist

### Information to Collect

- [ ] Business name and description
- [ ] Logo (SVG preferred, PNG acceptable)
- [ ] Brand colors (primary, secondary, accent)
- [ ] Contact information (email, phone, address)
- [ ] Social media links
- [ ] Product categories structure
- [ ] Sample products (10-20 for initial setup)
- [ ] Shipping zones and rates
- [ ] Return/refund policy
- [ ] Payment gateway credentials

### Technical Requirements

- [ ] Domain name (or purchase for client)
- [ ] Razorpay account (client-owned)
- [ ] Google OAuth credentials (optional)
- [ ] Email service (SendGrid/SMTP)
- [ ] Cloud storage (Cloudinary/S3 for images)

### Post-Launch

- [ ] Admin panel training session (1-2 hours)
- [ ] Documentation handover
- [ ] Backup procedures explained
- [ ] Support contact established

---

## Key Selling Points for Clients

Use these when pitching to potential clients:

### 1. **Complete Admin Panel**
"You'll have full control over your store - add products, manage orders, track inventory, create discounts - all without any technical knowledge."

### 2. **Mobile-First Design**
"70% of online shopping happens on mobile. Your store will look perfect on phones, tablets, and computers."

### 3. **Indian Payment Gateway**
"Integrated with Razorpay - accept UPI, credit/debit cards, netbanking, and wallets. Quick settlements to your bank account."

### 4. **SEO Optimized**
"Built-in SEO features help your store rank higher on Google, bringing more organic traffic."

### 5. **Scalable Architecture**
"Start small and grow big. The same platform handles 10 products or 10,000 products."

### 6. **Multi-Vendor Ready**
"Want to become a marketplace? The platform supports multiple vendors with commission tracking and payouts."

---

## Common Customizations

### Adding New Product Attributes

1. Update `prisma/seed.ts` with new ProductType
2. Run `npm run db:seed`
3. New attributes appear in admin product form

### Changing Currency

Edit `src/config/site.config.ts`:
```typescript
currency: "USD",
currencySymbol: "$",
```

### Adding Shipping Zones

Edit `src/config/shipping.config.ts` or manage via admin panel.

### Custom Homepage Layout

Edit `src/app/(storefront)/page.tsx` to modify sections.

---

## Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Test connection
psql -U username -d database_name
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Payment Not Working
- Verify Razorpay keys are correct
- Check webhook URL is accessible
- Ensure HTTPS is configured

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Razorpay Integration Guide](https://razorpay.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

## Support Workflow

For each client project, maintain:

1. **Private Git repository** - Version control
2. **Environment documentation** - All credentials stored securely
3. **Change log** - Track all customizations
4. **Backup schedule** - Database backups

---

*This template is designed to maximize reusability while allowing full customization for each client's unique needs.*
