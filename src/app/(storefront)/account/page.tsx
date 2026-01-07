"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  User, 
  Package, 
  MapPin, 
  Heart, 
  Settings, 
  LogOut,
  ChevronRight,
  Edit,
  Plus,
  Clock
} from "lucide-react";
import { Button, Input, Badge } from "@/components/ui";
import { formatPrice } from "@/lib/currency";

// Mock user data
const user = {
  name: "Priya Sharma",
  email: "priya@example.com",
  phone: "+91 98765 43210",
  createdAt: "2023-06-15",
};

const orders = [
  {
    id: "ORD-2024-00156",
    date: "2024-01-06",
    status: "PROCESSING",
    total: 157500,
    items: 2,
  },
  {
    id: "ORD-2024-00148",
    date: "2023-12-20",
    status: "DELIVERED",
    total: 45000,
    items: 1,
  },
  {
    id: "ORD-2024-00132",
    date: "2023-11-15",
    status: "DELIVERED",
    total: 285000,
    items: 3,
  },
];

const addresses = [
  {
    id: "1",
    name: "Home",
    fullName: "Priya Sharma",
    phone: "+91 98765 43210",
    address: "123, MG Road, Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400058",
    isDefault: true,
  },
  {
    id: "2",
    name: "Office",
    fullName: "Priya Sharma",
    phone: "+91 98765 43211",
    address: "456, IT Park, Powai",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400076",
    isDefault: false,
  },
];

type AccountTab = "overview" | "orders" | "addresses" | "wishlist" | "settings";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<AccountTab>("overview");

  const tabs = [
    { id: "overview" as AccountTab, label: "Overview", icon: User },
    { id: "orders" as AccountTab, label: "Orders", icon: Package },
    { id: "addresses" as AccountTab, label: "Addresses", icon: MapPin },
    { id: "wishlist" as AccountTab, label: "Wishlist", icon: Heart },
    { id: "settings" as AccountTab, label: "Settings", icon: Settings },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "success" | "primary" | "warning" | "secondary"> = {
      DELIVERED: "success",
      PROCESSING: "primary",
      SHIPPED: "primary",
      PENDING: "warning",
      CANCELLED: "secondary",
    };
    return <Badge variant={variants[status] || "secondary"}>{status}</Badge>;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        My Account
      </h1>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            {/* User Info */}
            <div className="mb-4 flex items-center gap-3 border-b border-gray-200 pb-4 dark:border-gray-800">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-lg font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                        : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {tab.label}
                  </button>
                );
              })}
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                <LogOut className="h-5 w-5" />
                Sign Out
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Overview */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Recent Orders */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-800">
                  <h2 className="font-semibold text-gray-900 dark:text-white">Recent Orders</h2>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-sm text-amber-600 hover:text-amber-700"
                  >
                    View All
                  </button>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-800">
                  {orders.slice(0, 2).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{order.id}</p>
                        <p className="text-sm text-gray-500">{order.date} • {order.items} items</p>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(order.status)}
                        <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                          {formatPrice(order.total)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Account Stats */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                  <Package className="h-6 w-6 text-amber-500" />
                  <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                    {orders.length}
                  </p>
                  <p className="text-sm text-gray-500">Total Orders</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                  <Heart className="h-6 w-6 text-red-500" />
                  <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">5</p>
                  <p className="text-sm text-gray-500">Wishlist Items</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                  <MapPin className="h-6 w-6 text-blue-500" />
                  <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                    {addresses.length}
                  </p>
                  <p className="text-sm text-gray-500">Saved Addresses</p>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {activeTab === "orders" && (
            <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
              <div className="border-b border-gray-200 p-4 dark:border-gray-800">
                <h2 className="font-semibold text-gray-900 dark:text-white">Order History</h2>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-800">
                {orders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
                        <Package className="h-5 w-5 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{order.id}</p>
                        <p className="text-sm text-gray-500">
                          <Clock className="mr-1 inline-block h-3 w-3" />
                          {order.date} • {order.items} items
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(order.status)}
                      <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                    <Link
                      href={`/orders/${order.id}`}
                      className="text-amber-600 hover:text-amber-700"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addresses */}
          {activeTab === "addresses" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 dark:text-white">Saved Addresses</h2>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Address
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {addr.name}
                        </span>
                        {addr.isDefault && (
                          <Badge variant="primary">Default</Badge>
                        )}
                      </div>
                      <button className="text-amber-600 hover:text-amber-700">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                      {addr.fullName}, {addr.phone}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wishlist Placeholder */}
          {activeTab === "wishlist" && (
            <div className="rounded-xl border border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
              <Heart className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-4 font-medium text-gray-900 dark:text-white">Your wishlist is empty</p>
              <p className="mt-2 text-sm text-gray-500">Save items you love by clicking the heart icon</p>
              <Link href="/products">
                <Button variant="gold" className="mt-4">Browse Products</Button>
              </Link>
            </div>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">Profile Information</h2>
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Full Name" defaultValue={user.name} />
                    <Input label="Phone" defaultValue={user.phone} />
                  </div>
                  <Input label="Email" defaultValue={user.email} disabled />
                  <Button variant="gold">Save Changes</Button>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">Change Password</h2>
                <div className="space-y-4">
                  <Input label="Current Password" type="password" />
                  <Input label="New Password" type="password" />
                  <Input label="Confirm New Password" type="password" />
                  <Button variant="outline">Update Password</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
