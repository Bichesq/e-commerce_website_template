import Link from "next/link";
import {
  Package,
  IndianRupee,
  AlertTriangle,
  Users,
  ShoppingBag,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { StatsCard, DataTable, StatusBadge } from "@/components/admin/DashboardStats";
import { formatPrice } from "@/lib/currency";
import { Button } from "@/components/ui";

// Mock data for demonstration
const mockStats = {
  totalOrders: 156,
  ordersChange: 12.5,
  totalRevenue: 2450000,
  revenueChange: 8.2,
  lowStockItems: 5,
  totalCustomers: 89,
  customersChange: 15.3,
};

const mockRecentOrders = [
  {
    id: "1",
    orderNumber: "ORD-2024-00156",
    customer: "Priya Sharma",
    total: 45000,
    status: "PROCESSING",
    paymentStatus: "PAID",
    date: "2024-01-06",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-00155",
    customer: "Rahul Patel",
    total: 125000,
    status: "CONFIRMED",
    paymentStatus: "PAID",
    date: "2024-01-06",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-00154",
    customer: "Anita Desai",
    total: 285000,
    status: "PENDING",
    paymentStatus: "PENDING",
    date: "2024-01-05",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-00153",
    customer: "Vikram Singh",
    total: 18000,
    status: "SHIPPED",
    paymentStatus: "PAID",
    date: "2024-01-05",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-00152",
    customer: "Meera Reddy",
    total: 165000,
    status: "DELIVERED",
    paymentStatus: "PAID",
    date: "2024-01-04",
  },
];

const mockTopProducts = [
  { id: "1", name: "Classic Gold Wedding Ring", sales: 24, revenue: 1080000 },
  { id: "2", name: "Diamond Solitaire Ring", sales: 18, revenue: 2250000 },
  { id: "3", name: "Traditional Gold Necklace", sales: 15, revenue: 4275000 },
  { id: "4", name: "Gold Bangle Set", sales: 12, revenue: 1980000 },
  { id: "5", name: "Gold Stud Earrings", sales: 35, revenue: 630000 },
];

const mockLowStockItems = [
  { id: "1", name: "Diamond Solitaire Ring", stock: 2, threshold: 5 },
  { id: "2", name: "Traditional Gold Necklace", stock: 1, threshold: 3 },
  { id: "3", name: "Gold Chain 22K", stock: 3, threshold: 10 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Welcome back! Here&apos;s what&apos;s happening with your store.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Orders"
          value={mockStats.totalOrders}
          change={{ value: mockStats.ordersChange, type: "increase" }}
          icon={Package}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
        />
        <StatsCard
          title="Revenue"
          value={formatPrice(mockStats.totalRevenue)}
          change={{ value: mockStats.revenueChange, type: "increase" }}
          icon={IndianRupee}
          iconColor="text-green-600"
          iconBgColor="bg-green-100 dark:bg-green-900/30"
        />
        <StatsCard
          title="Low Stock Items"
          value={mockStats.lowStockItems}
          icon={AlertTriangle}
          iconColor="text-amber-600"
          iconBgColor="bg-amber-100 dark:bg-amber-900/30"
        />
        <StatsCard
          title="Total Customers"
          value={mockStats.totalCustomers}
          change={{ value: mockStats.customersChange, type: "increase" }}
          icon={Users}
          iconColor="text-purple-600"
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders - Takes 2 columns */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Orders
              </h2>
              <Link
                href="/admin/orders"
                className="flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-700"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <DataTable
              columns={[
                { key: "orderNumber", header: "Order" },
                { key: "customer", header: "Customer" },
                {
                  key: "total",
                  header: "Total",
                  render: (item) => formatPrice(item.total),
                },
                {
                  key: "status",
                  header: "Status",
                  render: (item) => (
                    <StatusBadge status={item.status} variant="order" />
                  ),
                },
                {
                  key: "paymentStatus",
                  header: "Payment",
                  render: (item) => (
                    <StatusBadge status={item.paymentStatus} variant="payment" />
                  ),
                },
                { key: "date", header: "Date" },
              ]}
              data={mockRecentOrders}
              keyField="id"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Low Stock Alert */}
          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-800">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Low Stock Alert
              </h2>
              <Link
                href="/admin/inventory"
                className="text-sm font-medium text-amber-600 hover:text-amber-700"
              >
                View all
              </Link>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-800">
              {mockLowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      Threshold: {item.threshold}
                    </p>
                  </div>
                  <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-800 dark:bg-red-900/30 dark:text-red-400">
                    {item.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Products */}
          <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-800">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                <TrendingUp className="h-5 w-5 text-green-500" />
                Top Products
              </h2>
              <Link
                href="/admin/products"
                className="text-sm font-medium text-amber-600 hover:text-amber-700"
              >
                View all
              </Link>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-800">
              {mockTopProducts.slice(0, 5).map((product, index) => (
                <div key={product.id} className="flex items-center gap-3 p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {product.sales} sales
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {formatPrice(product.revenue)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/products/new">
            <Button variant="gold">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </Link>
          <Link href="/admin/orders">
            <Button variant="outline">
              <Package className="mr-2 h-4 w-4" />
              View Orders
            </Button>
          </Link>
          <Link href="/admin/inventory">
            <Button variant="outline">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Manage Inventory
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
