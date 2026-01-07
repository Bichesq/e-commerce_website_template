"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Eye,
  Package,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

// Mock vendor orders data
const vendorOrders = [
  {
    id: "ORD-2026-12345",
    product: "22KT Gold Necklace Set",
    productImage: null,
    customer: "Priya Sharma",
    customerEmail: "priya@email.com",
    quantity: 1,
    amount: 45000,
    commission: 4500,
    netAmount: 40500,
    status: "pending",
    paymentStatus: "paid",
    date: "2026-01-07T10:30:00",
  },
  {
    id: "ORD-2026-12344",
    product: "Diamond Studded Ring",
    productImage: null,
    customer: "Rahul Mehta",
    customerEmail: "rahul@email.com",
    quantity: 1,
    amount: 32000,
    commission: 3200,
    netAmount: 28800,
    status: "processing",
    paymentStatus: "paid",
    date: "2026-01-06T14:15:00",
  },
  {
    id: "ORD-2026-12343",
    product: "Antique Gold Bangles Set",
    productImage: null,
    customer: "Aishwarya Kumar",
    customerEmail: "aish@email.com",
    quantity: 2,
    amount: 56000,
    commission: 5600,
    netAmount: 50400,
    status: "shipped",
    paymentStatus: "paid",
    date: "2026-01-05T09:45:00",
  },
  {
    id: "ORD-2026-12342",
    product: "Pearl Drop Earrings",
    productImage: null,
    customer: "Meera Desai",
    customerEmail: "meera@email.com",
    quantity: 1,
    amount: 12000,
    commission: 1200,
    netAmount: 10800,
    status: "delivered",
    paymentStatus: "paid",
    date: "2026-01-04T16:20:00",
  },
  {
    id: "ORD-2026-12341",
    product: "Temple Jewelry Set",
    productImage: null,
    customer: "Sneha Patel",
    customerEmail: "sneha@email.com",
    quantity: 1,
    amount: 55000,
    commission: 5500,
    netAmount: 49500,
    status: "cancelled",
    paymentStatus: "refunded",
    date: "2026-01-03T11:00:00",
  },
];

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Pending" },
  processing: { color: "bg-blue-100 text-blue-800", icon: Package, label: "Processing" },
  shipped: { color: "bg-purple-100 text-purple-800", icon: Truck, label: "Shipped" },
  delivered: { color: "bg-green-100 text-green-800", icon: CheckCircle, label: "Delivered" },
  cancelled: { color: "bg-red-100 text-red-800", icon: XCircle, label: "Cancelled" },
};

export default function VendorOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders = vendorOrders.filter((order) => {
    const matchesSearch = 
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.product.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: vendorOrders.length,
    pending: vendorOrders.filter(o => o.status === "pending").length,
    processing: vendorOrders.filter(o => o.status === "processing").length,
    shipped: vendorOrders.filter(o => o.status === "shipped").length,
    delivered: vendorOrders.filter(o => o.status === "delivered").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          My Orders
        </h1>
        <p className="mt-1 text-gray-500">
          Track and manage orders for your products
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Total Orders", value: stats.total, color: "text-gray-900" },
          { label: "Pending", value: stats.pending, color: "text-yellow-600" },
          { label: "Processing", value: stats.processing, color: "text-blue-600" },
          { label: "Shipped", value: stats.shipped, color: "text-purple-600" },
          { label: "Delivered", value: stats.delivered, color: "text-green-600" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className={`mt-1 text-2xl font-bold ${stat.color} dark:text-white`}>
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by order ID, product, or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Order
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Your Earnings
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredOrders.map((order) => {
                  const statusInfo = statusConfig[order.status as keyof typeof statusConfig];
                  const StatusIcon = statusInfo.icon;
                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    >
                      <td className="whitespace-nowrap px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {order.id}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {order.product}
                          </p>
                          <p className="text-sm text-gray-500">
                            Qty: {order.quantity}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-gray-900 dark:text-white">
                            {order.customer}
                          </p>
                          <p className="text-sm text-gray-500">
                            {order.customerEmail}
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <p className="font-medium text-gray-900 dark:text-white">
                          ₹{order.amount.toLocaleString()}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div>
                          <p className="font-medium text-emerald-600">
                            ₹{order.netAmount.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">
                            -{order.commission.toLocaleString()} commission
                          </p>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusInfo.color}`}>
                          <StatusIcon className="h-3 w-3" />
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right">
                        <Link href={`/vendor/orders/${order.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-500">No orders found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
