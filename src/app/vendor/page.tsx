"use client";

export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Eye,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// Mock data for vendor dashboard
const vendorStats = {
  totalProducts: 24,
  activeProducts: 20,
  totalOrders: 156,
  pendingOrders: 8,
  totalEarnings: 245000,
  pendingPayout: 35000,
  thisMonthEarnings: 48000,
  lastMonthEarnings: 42000,
  productViews: 3450,
  conversionRate: 4.2,
};

const recentOrders = [
  {
    id: "ORD-2026-12345",
    product: "22KT Gold Necklace",
    customer: "Priya S.",
    amount: 45000,
    status: "pending",
    date: "2024-01-07",
  },
  {
    id: "ORD-2026-12344",
    product: "Diamond Ring Set",
    customer: "Rahul M.",
    amount: 32000,
    status: "shipped",
    date: "2024-01-06",
  },
  {
    id: "ORD-2026-12343",
    product: "Gold Bangles (2)",
    customer: "Aishwarya K.",
    amount: 28000,
    status: "delivered",
    date: "2024-01-05",
  },
  {
    id: "ORD-2026-12342",
    product: "Pearl Earrings",
    customer: "Meera D.",
    amount: 12000,
    status: "delivered",
    date: "2024-01-04",
  },
];

const topProducts = [
  { name: "22KT Gold Necklace", sales: 42, revenue: 189000, views: 1250 },
  { name: "Diamond Ring Set", sales: 28, revenue: 140000, views: 980 },
  { name: "Gold Bangles", sales: 35, revenue: 105000, views: 820 },
  { name: "Pearl Earrings", sales: 24, revenue: 48000, views: 650 },
];

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock },
  shipped: { color: "bg-blue-100 text-blue-800", icon: Package },
  delivered: { color: "bg-green-100 text-green-800", icon: CheckCircle },
  cancelled: { color: "bg-red-100 text-red-800", icon: AlertCircle },
};

export default function VendorDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const earningsGrowth = ((vendorStats.thisMonthEarnings - vendorStats.lastMonthEarnings) / vendorStats.lastMonthEarnings) * 100;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Vendor Dashboard
        </h1>
        <p className="mt-1 text-gray-500">
          Welcome back! Here's an overview of your store performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Products */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Active Products
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  {vendorStats.activeProducts}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  of {vendorStats.totalProducts} total
                </p>
              </div>
              <div className="rounded-full bg-emerald-100 p-3 dark:bg-emerald-900/20">
                <ShoppingBag className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Orders
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  {vendorStats.totalOrders}
                </p>
                <p className="mt-1 text-xs text-yellow-600">
                  {vendorStats.pendingOrders} pending
                </p>
              </div>
              <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/20">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Earnings */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  This Month
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{vendorStats.thisMonthEarnings.toLocaleString()}
                </p>
                <p className={`mt-1 flex items-center text-xs ${earningsGrowth >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {earningsGrowth >= 0 ? (
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="mr-1 h-3 w-3" />
                  )}
                  {Math.abs(earningsGrowth).toFixed(1)}% vs last month
                </p>
              </div>
              <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/20">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pending Payout */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Pending Payout
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{vendorStats.pendingPayout.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Next payout: Jan 15
                </p>
              </div>
              <div className="rounded-full bg-amber-100 p-3 dark:bg-amber-900/20">
                <TrendingUp className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Link href="/vendor/orders">
              <Button variant="ghost" size="sm">
                View All <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => {
                const statusInfo = statusConfig[order.status as keyof typeof statusConfig];
                const StatusIcon = statusInfo.icon;
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between rounded-lg border border-gray-100 p-4 dark:border-gray-800"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">
                        {order.product}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.id} • {order.customer}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900 dark:text-white">
                        ₹{order.amount.toLocaleString()}
                      </p>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${statusInfo.color}`}>
                        <StatusIcon className="h-3 w-3" />
                        {order.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top Products</CardTitle>
            <Link href="/vendor/products">
              <Button variant="ghost" size="sm">
                Manage <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center gap-4 rounded-lg border border-gray-100 p-4 dark:border-gray-800"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {product.sales} sales • {product.views} views
                    </p>
                  </div>
                  <p className="font-medium text-emerald-600">
                    ₹{product.revenue.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/vendor/products/new">
              <Button variant="outline" className="w-full justify-start gap-2">
                <ShoppingBag className="h-4 w-4" />
                Add New Product
              </Button>
            </Link>
            <Link href="/vendor/orders?status=pending">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Package className="h-4 w-4" />
                View Pending Orders
              </Button>
            </Link>
            <Link href="/vendor/payouts">
              <Button variant="outline" className="w-full justify-start gap-2">
                <DollarSign className="h-4 w-4" />
                Request Payout
              </Button>
            </Link>
            <Link href="/vendor/settings">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Eye className="h-4 w-4" />
                View Store Profile
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
