"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, SlidersHorizontal, Grid3X3, List, X } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { ProductCard } from "@/components/storefront";

// Mock products data
const allProducts = [
  { id: "1", name: "Classic Gold Wedding Ring", slug: "classic-gold-wedding-ring", image: null, price: 45000, category: "Rings", attributes: { gold_purity: "22K", weight: 8.5 }, rating: 4.8, reviewCount: 124 },
  { id: "2", name: "Diamond Solitaire Ring", slug: "diamond-solitaire-ring", image: null, price: 125000, salePrice: 112500, category: "Rings", attributes: { gold_purity: "18K", weight: 5.2 }, rating: 4.9, reviewCount: 89, isNew: true },
  { id: "3", name: "Traditional Gold Necklace", slug: "traditional-gold-necklace", image: null, price: 285000, category: "Necklaces", attributes: { gold_purity: "22K", weight: 45 }, rating: 5, reviewCount: 67 },
  { id: "4", name: "Gold Stud Earrings", slug: "gold-stud-earrings", image: null, price: 18000, category: "Earrings", attributes: { gold_purity: "24K", weight: 2.8 }, rating: 4.7, reviewCount: 203 },
  { id: "5", name: "Gold Bangle Set", slug: "gold-bangle-set", image: null, price: 165000, category: "Bracelets", attributes: { gold_purity: "22K", weight: 32 }, rating: 4.6, reviewCount: 45, isNew: true },
  { id: "6", name: "Pearl Drop Earrings", slug: "pearl-drop-earrings", image: null, price: 42000, category: "Earrings", attributes: { gold_purity: "18K", weight: 4.5 }, rating: 4.5, reviewCount: 32 },
  { id: "7", name: "Antique Gold Pendant", slug: "antique-gold-pendant", image: null, price: 35000, salePrice: 29750, category: "Necklaces", attributes: { gold_purity: "22K", weight: 6 }, rating: 4.4, reviewCount: 28 },
  { id: "8", name: "Ruby Studded Ring", slug: "ruby-studded-ring", image: null, price: 78000, category: "Rings", attributes: { gold_purity: "18K", weight: 7.2 }, rating: 4.8, reviewCount: 56, isNew: true },
  { id: "9", name: "Gold Chain 22K", slug: "gold-chain-22k", image: null, price: 95000, category: "Necklaces", attributes: { gold_purity: "22K", weight: 15 }, rating: 4.6, reviewCount: 78 },
  { id: "10", name: "Diamond Hoop Earrings", slug: "diamond-hoop-earrings", image: null, price: 68000, category: "Earrings", attributes: { gold_purity: "18K", weight: 6 }, rating: 4.7, reviewCount: 42 },
  { id: "11", name: "Gold Anklet", slug: "gold-anklet", image: null, price: 28000, category: "Anklets", attributes: { gold_purity: "22K", weight: 8 }, rating: 4.5, reviewCount: 35 },
  { id: "12", name: "Gold Coin 10g", slug: "gold-coin-10g", image: null, price: 62000, category: "Coins", attributes: { gold_purity: "24K", weight: 10 }, rating: 4.9, reviewCount: 156 },
];

const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets", "Anklets", "Coins"];
const goldPurities = ["All", "24K", "22K", "18K", "14K"];
const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹25,000", min: 0, max: 25000 },
  { label: "₹25,000 - ₹50,000", min: 25000, max: 50000 },
  { label: "₹50,000 - ₹1,00,000", min: 50000, max: 100000 },
  { label: "₹1,00,000 - ₹2,00,000", min: 100000, max: 200000 },
  { label: "Above ₹2,00,000", min: 200000, max: Infinity },
];
const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "popular", label: "Most Popular" },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPurity, setSelectedPurity] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filter products
  let filteredProducts = allProducts.filter((product) => {
    if (selectedCategory !== "All" && product.category !== selectedCategory) return false;
    if (selectedPurity !== "All" && product.attributes?.gold_purity !== selectedPurity) return false;
    const range = priceRanges[selectedPriceRange];
    const price = product.salePrice || product.price;
    if (price < range.min || price > range.max) return false;
    return true;
  });

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return (a.salePrice || a.price) - (b.salePrice || b.price);
      case "price-high":
        return (b.salePrice || b.price) - (a.salePrice || a.price);
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      case "popular":
        return (b.reviewCount || 0) - (a.reviewCount || 0);
      default:
        return 0;
    }
  });

  const activeFiltersCount = [
    selectedCategory !== "All",
    selectedPurity !== "All",
    selectedPriceRange !== 0,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedPurity("All");
    setSelectedPriceRange(0);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-amber-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white">Products</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          All Products
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Explore our complete collection of handcrafted gold jewelry
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 space-y-6">
            {/* Categories */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Categories</h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      selectedCategory === cat
                        ? "bg-amber-50 font-medium text-amber-600 dark:bg-amber-900/20"
                        : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Gold Purity */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Gold Purity</h3>
              <div className="space-y-1">
                {goldPurities.map((purity) => (
                  <button
                    key={purity}
                    onClick={() => setSelectedPurity(purity)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      selectedPurity === purity
                        ? "bg-amber-50 font-medium text-amber-600 dark:bg-amber-900/20"
                        : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                    }`}
                  >
                    {purity}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Price Range</h3>
              <div className="space-y-1">
                {priceRanges.map((range, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedPriceRange(index)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      selectedPriceRange === index
                        ? "bg-amber-50 font-medium text-amber-600 dark:bg-amber-900/20"
                        : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <Button variant="outline" className="w-full" onClick={clearFilters}>
                Clear All Filters
              </Button>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center gap-4">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs text-white">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <span className="text-sm text-gray-500">
                {filteredProducts.length} products
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {/* View Mode */}
              <div className="hidden items-center gap-1 rounded-lg border border-gray-300 p-1 dark:border-gray-700 sm:flex">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded p-1.5 ${viewMode === "grid" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`rounded p-1.5 ${viewMode === "list" ? "bg-gray-100 dark:bg-gray-700" : ""}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500">Active filters:</span>
              {selectedCategory !== "All" && (
                <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory("All")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedPurity !== "All" && (
                <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                  {selectedPurity}
                  <button onClick={() => setSelectedPurity("All")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedPriceRange !== 0 && (
                <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                  {priceRanges[selectedPriceRange].label}
                  <button onClick={() => setSelectedPriceRange(0)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                : "grid-cols-1"
            }`}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-white py-16 text-center dark:border-gray-800 dark:bg-gray-900">
              <p className="text-lg font-medium text-gray-900 dark:text-white">
                No products found
              </p>
              <p className="mt-2 text-gray-500">
                Try adjusting your filters to find what you&apos;re looking for.
              </p>
              <Button variant="outline" className="mt-4" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          )}

          {/* Load More (Placeholder) */}
          {filteredProducts.length > 0 && (
            <div className="mt-8 text-center">
              <Button variant="outline" size="lg">
                Load More Products
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
