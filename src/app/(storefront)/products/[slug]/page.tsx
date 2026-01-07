"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Heart, 
  Share2, 
  ShoppingCart, 
  Minus, 
  Plus, 
  Star, 
  Truck, 
  Shield, 
  RotateCcw,
  Check,
  ChevronRight
} from "lucide-react";
import { Button, Badge } from "@/components/ui";
import { ProductCard } from "@/components/storefront";
import { formatPrice } from "@/lib/currency";

// Mock product data
const product = {
  id: "1",
  name: "Classic Gold Wedding Ring",
  slug: "classic-gold-wedding-ring",
  shortDescription: "Timeless 22K gold wedding band with elegant finish",
  description: `
    <p>This beautifully crafted classic wedding ring is made from premium 22K gold, perfect for your special day and beyond. The ring features a sleek, polished finish that catches the light beautifully, symbolizing the eternal nature of your love.</p>
    <h3>Product Highlights</h3>
    <ul>
      <li>Made from 22 Karat pure gold</li>
      <li>BIS Hallmark certified for purity guarantee</li>
      <li>Comfortable fit for everyday wear</li>
      <li>Mirror polished finish</li>
      <li>Suitable for both men and women</li>
    </ul>
    <h3>Care Instructions</h3>
    <p>To maintain the shine of your gold ring, clean it regularly with a soft cloth. Avoid contact with harsh chemicals, perfumes, and chlorinated water. Store separately in a soft pouch to prevent scratches.</p>
  `,
  images: [null, null, null, null],
  price: 45000,
  category: { name: "Rings", slug: "rings" },
  productType: { name: "Jewelry" },
  attributes: {
    gold_purity: "22K",
    weight: 8.5,
    hallmark: true,
    stone_type: "None",
  },
  rating: 4.8,
  reviewCount: 124,
  inStock: true,
  stockQty: 10,
  sku: "GR-22K-CLASSIC-001",
};

const relatedProducts = [
  { id: "2", name: "Diamond Solitaire Ring", slug: "diamond-solitaire-ring", image: null, price: 125000, salePrice: 112500, category: "Rings", attributes: { gold_purity: "18K", weight: 5.2 }, rating: 4.9, reviewCount: 89, isNew: true },
  { id: "8", name: "Ruby Studded Ring", slug: "ruby-studded-ring", image: null, price: 78000, category: "Rings", attributes: { gold_purity: "18K", weight: 7.2 }, rating: 4.8, reviewCount: 56 },
  { id: "9", name: "Gold Band Ring", slug: "gold-band-ring", image: null, price: 32000, category: "Rings", attributes: { gold_purity: "22K", weight: 5 }, rating: 4.6, reviewCount: 45 },
  { id: "10", name: "Platinum Ring", slug: "platinum-ring", image: null, price: 85000, category: "Rings", attributes: { gold_purity: "18K", weight: 6 }, rating: 4.7, reviewCount: 32 },
];

export default function ProductDetailPage() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");

  const discount = product.price ? 0 : 0; // Would calculate if salePrice existed

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-amber-600">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="hover:text-amber-600">Products</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/categories/${product.category.slug}`} className="hover:text-amber-600">
          {product.category.name}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900 dark:text-white">{product.name}</span>
      </nav>

      {/* Product Section */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
            {product.images[selectedImageIndex] ? (
              <Image
                src={product.images[selectedImageIndex]!}
                alt={product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="text-[120px]">💎</span>
              </div>
            )}
            {!product.inStock && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <span className="rounded-lg bg-white px-4 py-2 font-semibold text-gray-900">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail Gallery */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  selectedImageIndex === index
                    ? "border-amber-500"
                    : "border-transparent"
                }`}
              >
                <div className="flex h-full items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <span className="text-2xl">💎</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          {/* Category & Badges */}
          <div className="mb-2 flex items-center gap-2">
            <Link
              href={`/categories/${product.category.slug}`}
              className="text-sm font-medium uppercase tracking-wide text-amber-600 hover:text-amber-700"
            >
              {product.category.name}
            </Link>
            {product.inStock && (
              <Badge variant="success">In Stock</Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= Math.round(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="font-medium text-gray-900 dark:text-white">
              {product.rating}
            </span>
            <Link href="#reviews" className="text-sm text-gray-500 hover:text-amber-600">
              ({product.reviewCount} reviews)
            </Link>
          </div>

          {/* Short Description */}
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            {product.shortDescription}
          </p>

          {/* Attributes */}
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="rounded-lg bg-amber-50 px-4 py-2 dark:bg-amber-900/20">
              <p className="text-xs text-gray-500">Gold Purity</p>
              <p className="font-semibold text-amber-700 dark:text-amber-400">
                {String(product.attributes.gold_purity)}
              </p>
            </div>
            <div className="rounded-lg bg-gray-100 px-4 py-2 dark:bg-gray-800">
              <p className="text-xs text-gray-500">Weight</p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {product.attributes.weight}g
              </p>
            </div>
            {product.attributes.hallmark && (
              <div className="flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 dark:bg-green-900/20">
                <Check className="h-4 w-4 text-green-600" />
                <span className="font-semibold text-green-700 dark:text-green-400">
                  BIS Hallmark
                </span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-lg text-gray-500 line-through">
                  {formatPrice(product.price)}
                </span>
                <Badge variant="danger">-{discount}%</Badge>
              </>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Inclusive of all taxes
          </p>

          {/* Quantity & Add to Cart */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center rounded-lg border border-gray-300 dark:border-gray-700">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stockQty, quantity + 1))}
                className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                disabled={quantity >= product.stockQty}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button variant="gold" size="lg" className="flex-1" disabled={!product.inStock}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>

            <Button variant="outline" size="lg">
              <Heart className="h-5 w-5" />
            </Button>

            <Button variant="outline" size="lg">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* SKU */}
          <p className="mt-4 text-sm text-gray-500">
            SKU: <span className="font-medium">{product.sku}</span>
          </p>

          {/* Trust Badges */}
          <div className="mt-8 grid grid-cols-3 gap-4 rounded-xl border border-gray-200 p-4 dark:border-gray-800">
            <div className="flex flex-col items-center text-center">
              <Truck className="h-6 w-6 text-amber-500" />
              <span className="mt-2 text-xs font-medium">Free Shipping</span>
              <span className="text-xs text-gray-500">Above ₹10,000</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="h-6 w-6 text-amber-500" />
              <span className="mt-2 text-xs font-medium">Certified</span>
              <span className="text-xs text-gray-500">BIS Hallmark</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw className="h-6 w-6 text-amber-500" />
              <span className="mt-2 text-xs font-medium">Easy Returns</span>
              <span className="text-xs text-gray-500">15 Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description & Reviews */}
      <div className="mt-12">
        <div className="flex border-b border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-6 py-3 text-sm font-medium ${
              activeTab === "description"
                ? "border-b-2 border-amber-500 text-amber-600"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-6 py-3 text-sm font-medium ${
              activeTab === "reviews"
                ? "border-b-2 border-amber-500 text-amber-600"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Reviews ({product.reviewCount})
          </button>
        </div>

        <div className="py-8">
          {activeTab === "description" && (
            <div
              className="prose prose-amber max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          )}
          {activeTab === "reviews" && (
            <div className="text-center text-gray-500">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                Customer Reviews Coming Soon
              </p>
              <p className="mt-2">
                Reviews will be displayed here once available.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-12 border-t border-gray-200 pt-12 dark:border-gray-800">
        <h2 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </section>
    </div>
  );
}
