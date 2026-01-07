import Link from "next/link";
import { ArrowRight, Shield, Truck, RotateCcw, Award } from "lucide-react";
import { Button } from "@/components/ui";
import { ProductCard, CategoryCard } from "@/components/storefront";
import { siteConfig } from "@/config/site.config";

// Mock data for demonstration
const featuredProducts = [
  {
    id: "1",
    name: "Classic Gold Wedding Ring",
    slug: "classic-gold-wedding-ring",
    image: null,
    price: 45000,
    category: "Rings",
    attributes: { gold_purity: "22K", weight: 8.5 },
    rating: 4.8,
    reviewCount: 124,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Diamond Solitaire Ring",
    slug: "diamond-solitaire-ring",
    image: null,
    price: 125000,
    salePrice: 112500,
    category: "Rings",
    attributes: { gold_purity: "18K", weight: 5.2 },
    rating: 4.9,
    reviewCount: 89,
    isNew: true,
  },
  {
    id: "3",
    name: "Traditional Gold Necklace",
    slug: "traditional-gold-necklace",
    image: null,
    price: 285000,
    category: "Necklaces",
    attributes: { gold_purity: "22K", weight: 45 },
    rating: 5,
    reviewCount: 67,
    isFeatured: true,
  },
  {
    id: "4",
    name: "Gold Stud Earrings",
    slug: "gold-stud-earrings",
    image: null,
    price: 18000,
    category: "Earrings",
    attributes: { gold_purity: "24K", weight: 2.8 },
    rating: 4.7,
    reviewCount: 203,
  },
];

const newArrivals = [
  {
    id: "5",
    name: "Gold Bangle Set",
    slug: "gold-bangle-set",
    image: null,
    price: 165000,
    category: "Bracelets",
    attributes: { gold_purity: "22K", weight: 32 },
    rating: 4.6,
    reviewCount: 45,
    isNew: true,
  },
  {
    id: "6",
    name: "Pearl Drop Earrings",
    slug: "pearl-drop-earrings",
    image: null,
    price: 42000,
    category: "Earrings",
    attributes: { gold_purity: "18K", weight: 4.5 },
    rating: 4.5,
    reviewCount: 32,
    isNew: true,
  },
  {
    id: "7",
    name: "Antique Gold Pendant",
    slug: "antique-gold-pendant",
    image: null,
    price: 35000,
    salePrice: 29750,
    category: "Necklaces",
    attributes: { gold_purity: "22K", weight: 6 },
    rating: 4.4,
    reviewCount: 28,
    isNew: true,
  },
  {
    id: "8",
    name: "Ruby Studded Ring",
    slug: "ruby-studded-ring",
    image: null,
    price: 78000,
    category: "Rings",
    attributes: { gold_purity: "18K", weight: 7.2 },
    rating: 4.8,
    reviewCount: 56,
    isNew: true,
  },
];

const categories = [
  { name: "Rings", slug: "rings", productCount: 48 },
  { name: "Necklaces", slug: "necklaces", productCount: 36 },
  { name: "Earrings", slug: "earrings", productCount: 52 },
  { name: "Bracelets", slug: "bracelets", productCount: 24 },
  { name: "Anklets", slug: "anklets", productCount: 18 },
  { name: "Coins", slug: "coins", productCount: 12 },
];

const features = [
  {
    icon: Shield,
    title: "BIS Hallmark Certified",
    description: "100% certified gold with purity guarantee",
  },
  {
    icon: Truck,
    title: "Free Insured Shipping",
    description: "On orders above ₹10,000",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "15-day hassle-free returns",
  },
  {
    icon: Award,
    title: "Lifetime Exchange",
    description: "Exchange old gold for new designs",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-yellow-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="absolute inset-0 bg-[url('/patterns/gold-pattern.svg')] opacity-5" />
        <div className="container relative mx-auto px-4 py-16 lg:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                ✨ New Collection 2024
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
                Exquisite Gold
                <span className="block bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  Jewelry Collection
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
                Discover our handcrafted collection of premium gold jewelry. 
                From timeless classics to modern designs, find the perfect piece for every occasion.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link href="/products">
                  <Button variant="gold" size="xl">
                    Shop Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button variant="outline" size="xl">
                    Browse Categories
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative h-[500px] w-full">
                {/* Placeholder for hero image */}
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-gradient-to-br from-amber-200 to-yellow-300 dark:from-amber-900/50 dark:to-yellow-900/50">
                  <span className="text-[120px]">💎</span>
                </div>
                {/* Decorative elements */}
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-amber-500/20" />
                <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-yellow-500/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-gray-200 bg-white py-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex items-center gap-3">
                  <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/30">
                    <Icon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {feature.title}
                    </p>
                    <p className="text-xs text-gray-500">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                Shop by Category
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Find the perfect piece for every occasion
              </p>
            </div>
            <Link
              href="/categories"
              className="hidden items-center gap-1 font-medium text-amber-600 hover:text-amber-700 sm:flex"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <CategoryCard key={category.slug} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                Featured Collection
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Our most popular and loved pieces
              </p>
            </div>
            <Link
              href="/products?featured=true"
              className="hidden items-center gap-1 font-medium text-amber-600 hover:text-amber-700 sm:flex"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 p-8 text-white md:p-12">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">
                  Special Diwali Offer
                </h2>
                <p className="mt-2 text-amber-100">
                  Get up to 15% off on all jewelry + Extra 5% off on prepaid orders
                </p>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-xl bg-white/10 px-6 py-4 backdrop-blur-sm">
                <span className="text-sm font-medium text-amber-100">Use Code</span>
                <span className="text-2xl font-bold tracking-wider">DIWALI2024</span>
              </div>
              <Link href="/products">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white bg-white/10 text-white hover:bg-white hover:text-amber-600"
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                New Arrivals
              </h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Fresh designs just added to our collection
              </p>
            </div>
            <Link
              href="/products?sort=newest"
              className="hidden items-center gap-1 font-medium text-amber-600 hover:text-amber-700 sm:flex"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Trusted by Over 10,000+ Happy Customers
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-8 grayscale opacity-60">
              {/* Placeholder for trust badges/logos */}
              <div className="h-8 w-24 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-8 w-24 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-8 w-24 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-8 w-24 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-8 w-24 rounded bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
