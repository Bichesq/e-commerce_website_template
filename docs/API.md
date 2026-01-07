# API Documentation

Complete API reference for the E-Commerce Website Template application.

## Base URL

```
Development: http://localhost:3000/api
Production: https://your-domain.com/api
```

## Authentication

Most endpoints require authentication. Include the session cookie or use the Auth.js session.

Admin-only endpoints require the `ADMIN` or `SUPER_ADMIN` role.
Vendor endpoints require the `VENDOR` role.

---

## Products API

### List Products

```http
GET /api/products
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 12) |
| search | string | Search in name, description |
| category | string | Category ID |
| productType | string | Product type ID |
| minPrice | number | Minimum price filter |
| maxPrice | number | Maximum price filter |
| sort | string | `newest`, `price-low`, `price-high`, `popular` |
| featured | boolean | Filter featured products |
| status | string | Product status (Admin only) |

**Response:**

```json
{
  "products": [
    {
      "id": "clmp...",
      "name": "22KT Gold Necklace",
      "slug": "22kt-gold-necklace",
      "price": 45000,
      "salePrice": null,
      "image": "/images/products/necklace.jpg",
      "category": { "id": "...", "name": "Necklaces", "slug": "necklaces" },
      "rating": 4.5,
      "reviewCount": 12,
      "inStock": true,
      "stockQty": 5,
      "isFeatured": true,
      "isNew": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 48,
    "totalPages": 4
  }
}
```

### Get Product

```http
GET /api/products/{slug}
```

**Response:**

```json
{
  "id": "clmp...",
  "name": "22KT Gold Necklace",
  "slug": "22kt-gold-necklace",
  "description": "Beautiful handcrafted gold necklace...",
  "shortDescription": "Premium 22KT gold necklace",
  "sku": "SKU-ABCD1234",
  "price": 45000,
  "salePrice": null,
  "images": [
    { "url": "/images/product-1.jpg", "alt": "Front view" },
    { "url": "/images/product-2.jpg", "alt": "Side view" }
  ],
  "category": { "id": "...", "name": "Necklaces", "slug": "necklaces" },
  "productType": { "id": "...", "name": "Gold Jewelry" },
  "attributes": { "purity": "22KT", "weight": "25g" },
  "rating": 4.5,
  "reviewCount": 12,
  "inStock": true,
  "stockQty": 5,
  "relatedProducts": [...]
}
```

### Create Product (Admin)

```http
POST /api/products
```

**Request Body:**

```json
{
  "name": "New Product",
  "description": "Product description",
  "shortDescription": "Short desc",
  "basePrice": 25000,
  "salePrice": 22000,
  "categoryId": "category-id",
  "productTypeId": "type-id",
  "attributes": { "purity": "18KT" },
  "images": [{ "url": "/path/to/image.jpg", "alt": "Alt text" }],
  "status": "ACTIVE",
  "isFeatured": false
}
```

### Update Product (Admin)

```http
PUT /api/products/{slug}
```

### Delete Product (Admin)

```http
DELETE /api/products/{slug}
```

*Soft deletes by setting status to ARCHIVED*

---

## Categories API

### List Categories

```http
GET /api/categories
```

**Response:**

```json
{
  "categories": [
    {
      "id": "clmp...",
      "name": "Necklaces",
      "slug": "necklaces",
      "image": "/images/categories/necklaces.jpg",
      "productCount": 24,
      "children": [
        { "id": "...", "name": "Gold Necklaces", "slug": "gold-necklaces" }
      ]
    }
  ]
}
```

### Create Category (Admin)

```http
POST /api/categories
```

---

## Orders API

### List Orders

```http
GET /api/orders
```

*Users see their own orders. Admins see all orders.*

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| page | number | Page number |
| limit | number | Items per page |
| status | string | Order status filter |
| paymentStatus | string | Payment status filter |

### Create Order

```http
POST /api/orders
```

**Request Body:**

```json
{
  "items": [
    { "productId": "prod-id", "quantity": 2 }
  ],
  "addressId": "address-id",
  "couponCode": "SAVE10"
}
```

### Get Order

```http
GET /api/orders/{id}
```

### Update Order Status (Admin)

```http
PUT /api/orders/{id}
```

**Request Body:**

```json
{
  "status": "SHIPPED",
  "paymentStatus": "PAID",
  "notes": "Shipped via FedEx"
}
```

---

## Cart API

### Get Cart

```http
GET /api/cart
```

**Response:**

```json
{
  "items": [
    {
      "id": "item-id",
      "productId": "prod-id",
      "name": "Product Name",
      "slug": "product-slug",
      "image": "/image.jpg",
      "price": 25000,
      "quantity": 2,
      "inStock": true,
      "maxQuantity": 5
    }
  ],
  "subtotal": 50000,
  "itemCount": 2
}
```

### Add to Cart

```http
POST /api/cart
```

```json
{
  "productId": "product-id",
  "quantity": 1
}
```

### Update Quantity

```http
PUT /api/cart
```

```json
{
  "itemId": "cart-item-id",
  "quantity": 3
}
```

### Remove from Cart

```http
DELETE /api/cart?itemId={id}
```

### Clear Cart

```http
DELETE /api/cart?clearAll=true
```

---

## Payment API

### Create Razorpay Order

```http
POST /api/payment/create-order
```

```json
{
  "orderId": "order-id"
}
```

**Response:**

```json
{
  "razorpayOrderId": "order_xxx",
  "amount": 5000000,
  "currency": "INR",
  "keyId": "rzp_test_xxx",
  "orderNumber": "ORD-2026-12345"
}
```

### Verify Payment

```http
POST /api/payment/verify
```

```json
{
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx",
  "razorpay_signature": "signature",
  "orderId": "order-id"
}
```

---

## User API

### Get Profile

```http
GET /api/user/profile
```

### Update Profile

```http
PUT /api/user/profile
```

```json
{
  "name": "John Doe",
  "phone": "+91 98765 43210"
}
```

### List Addresses

```http
GET /api/user/addresses
```

### Add Address

```http
POST /api/user/addresses
```

```json
{
  "label": "Home",
  "fullName": "John Doe",
  "phone": "+91 98765 43210",
  "addressLine1": "123 Main Street",
  "addressLine2": "Apt 4B",
  "city": "Mumbai",
  "state": "Maharashtra",
  "postalCode": "400001",
  "country": "India",
  "isDefault": true
}
```

---

## Coupon API

### Validate Coupon

```http
POST /api/coupons/validate
```

```json
{
  "code": "SAVE10",
  "orderTotal": 50000
}
```

**Response:**

```json
{
  "valid": true,
  "coupon": {
    "code": "SAVE10",
    "type": "PERCENTAGE",
    "value": 10,
    "description": "10% off"
  },
  "discount": 5000,
  "newTotal": 45000
}
```

---

## Vendor API

### Get Dashboard Stats

```http
GET /api/vendor/stats
```

### List Vendor Products

```http
GET /api/vendor/products
```

### Create Vendor Product

```http
POST /api/vendor/products
```

### List Vendor Orders

```http
GET /api/vendor/orders
```

### Get Payout History

```http
GET /api/vendor/payouts
```

### Request Payout

```http
POST /api/vendor/payouts
```

---

## Admin API

### Get Dashboard Stats

```http
GET /api/admin/stats
```

**Response:**

```json
{
  "products": { "total": 48, "active": 42, "draft": 6 },
  "orders": { "total": 156, "thisMonth": 24, "pending": 8 },
  "revenue": { "currentMonth": 245000, "lastMonth": 198000, "growth": 23.7 },
  "lowStock": [...],
  "users": { "total": 512, "newThisMonth": 34 },
  "recentOrders": [...],
  "topProducts": [...]
}
```

### Inventory Management

```http
GET /api/inventory
PUT /api/inventory
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "error": "Error message"
}
```

**Status Codes:**

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |
