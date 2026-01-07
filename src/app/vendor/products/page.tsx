"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Filter,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

// Mock vendor products data
const vendorProducts = [
  {
    id: "1",
    name: "22KT Gold Necklace Set",
    slug: "22kt-gold-necklace-set",
    sku: "GN-001",
    image: "/images/products/necklace-1.jpg",
    price: 45000,
    salePrice: null,
    stock: 5,
    status: "active",
    views: 1250,
    orders: 42,
  },
  {
    id: "2",
    name: "Diamond Studded Ring",
    slug: "diamond-studded-ring",
    sku: "DR-002",
    image: "/images/products/ring-1.jpg",
    price: 35000,
    salePrice: 32000,
    stock: 8,
    status: "active",
    views: 980,
    orders: 28,
  },
  {
    id: "3",
    name: "Antique Gold Bangles Set",
    slug: "antique-gold-bangles",
    sku: "GB-003",
    image: "/images/products/bangles-1.jpg",
    price: 28000,
    salePrice: null,
    stock: 3,
    status: "active",
    views: 820,
    orders: 35,
  },
  {
    id: "4",
    name: "Pearl Drop Earrings",
    slug: "pearl-drop-earrings",
    sku: "PE-004",
    image: "/images/products/earrings-1.jpg",
    price: 12000,
    salePrice: 10000,
    stock: 0,
    status: "out_of_stock",
    views: 650,
    orders: 24,
  },
  {
    id: "5",
    name: "Temple Jewelry Set",
    slug: "temple-jewelry-set",
    sku: "TJ-005",
    image: "/images/products/temple-1.jpg",
    price: 55000,
    salePrice: null,
    stock: 2,
    status: "draft",
    views: 0,
    orders: 0,
  },
];

const statusColors = {
  active: "bg-green-100 text-green-800",
  draft: "bg-gray-100 text-gray-800",
  out_of_stock: "bg-red-100 text-red-800",
  inactive: "bg-yellow-100 text-yellow-800",
};

const statusLabels = {
  active: "Active",
  draft: "Draft",
  out_of_stock: "Out of Stock",
  inactive: "Inactive",
};

export default function VendorProducts() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = vendorProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || product.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Products
          </h1>
          <p className="mt-1 text-gray-500">
            Manage your product listings
          </p>
        </div>
        <Link href="/vendor/products/new">
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="out_of_stock">Out of Stock</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                          <div className="flex h-full w-full items-center justify-center text-gray-400">
                            IMG
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {product.name}
                          </p>
                          <p className="text-sm text-gray-500">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          ₹{(product.salePrice || product.price).toLocaleString()}
                        </p>
                        {product.salePrice && (
                          <p className="text-sm text-gray-500 line-through">
                            ₹{product.price.toLocaleString()}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`font-medium ${product.stock === 0 ? "text-red-600" : product.stock <= 5 ? "text-yellow-600" : "text-gray-900 dark:text-white"}`}>
                        {product.stock} units
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[product.status as keyof typeof statusColors]}`}>
                        {statusLabels[product.status as keyof typeof statusLabels]}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="text-sm">
                        <p className="text-gray-900 dark:text-white">
                          {product.orders} orders
                        </p>
                        <p className="text-gray-500">{product.views} views</p>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/vendor/products/${product.id}/edit`}>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm">
                          {product.status === "active" ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-500">No products found</p>
              <Link href="/vendor/products/new">
                <Button className="mt-4 gap-2 bg-emerald-600 hover:bg-emerald-700">
                  <Plus className="h-4 w-4" />
                  Add Your First Product
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
