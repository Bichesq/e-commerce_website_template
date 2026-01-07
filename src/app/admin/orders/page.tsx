import Link from "next/link";
import { Search, Filter, Eye, Truck, Download } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { DataTable, StatusBadge } from "@/components/admin/DashboardStats";
import { formatPrice } from "@/lib/currency";

// Mock orders data
const mockOrders = [
  {
    id: "1",
    orderNumber: "ORD-2024-00156",
    customer: "Priya Sharma",
    email: "priya@example.com",
    items: 2,
    total: 170000,
    status: "PROCESSING",
    paymentStatus: "PAID",
    date: "2024-01-06",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-00155",
    customer: "Rahul Patel",
    email: "rahul@example.com",
    items: 1,
    total: 125000,
    status: "CONFIRMED",
    paymentStatus: "PAID",
    date: "2024-01-06",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-00154",
    customer: "Anita Desai",
    email: "anita@example.com",
    items: 3,
    total: 285000,
    status: "PENDING",
    paymentStatus: "PENDING",
    date: "2024-01-05",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-00153",
    customer: "Vikram Singh",
    email: "vikram@example.com",
    items: 1,
    total: 18000,
    status: "SHIPPED",
    paymentStatus: "PAID",
    date: "2024-01-05",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-00152",
    customer: "Meera Reddy",
    email: "meera@example.com",
    items: 2,
    total: 165000,
    status: "DELIVERED",
    paymentStatus: "PAID",
    date: "2024-01-04",
  },
  {
    id: "6",
    orderNumber: "ORD-2024-00151",
    customer: "Amit Kumar",
    email: "amit@example.com",
    items: 1,
    total: 45000,
    status: "CANCELLED",
    paymentStatus: "REFUNDED",
    date: "2024-01-04",
  },
];

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Orders
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage and track customer orders
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="mt-1 text-2xl font-bold text-yellow-600">3</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Processing</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">5</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Shipped</p>
          <p className="mt-1 text-2xl font-bold text-purple-600">8</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Delivered (This Month)</p>
          <p className="mt-1 text-2xl font-bold text-green-600">42</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="Search by order ID, customer name or email..."
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <select className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
            <option value="">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="PROCESSING">Processing</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          <select className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
            <option value="">Payment Status</option>
            <option value="PENDING">Pending</option>
            <option value="PAID">Paid</option>
            <option value="FAILED">Failed</option>
            <option value="REFUNDED">Refunded</option>
          </select>
          <input
            type="date"
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
          />
        </div>
      </div>

      {/* Orders Table */}
      <DataTable
        columns={[
          {
            key: "orderNumber",
            header: "Order",
            render: (item) => (
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {item.orderNumber}
                </p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            ),
          },
          {
            key: "customer",
            header: "Customer",
            render: (item) => (
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {item.customer}
                </p>
                <p className="text-xs text-gray-500">{item.email}</p>
              </div>
            ),
          },
          {
            key: "items",
            header: "Items",
          },
          {
            key: "total",
            header: "Total",
            render: (item) => (
              <span className="font-semibold">{formatPrice(item.total)}</span>
            ),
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
          {
            key: "actions",
            header: "",
            className: "text-right",
            render: (item) => (
              <div className="flex items-center justify-end gap-2">
                <Link
                  href={`/admin/orders/${item.id}`}
                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                  title="View Details"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                {item.status === "PROCESSING" && (
                  <button
                    className="rounded-md p-1.5 text-gray-400 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900/30"
                    title="Mark as Shipped"
                  >
                    <Truck className="h-4 w-4" />
                  </button>
                )}
              </div>
            ),
          },
        ]}
        data={mockOrders}
        keyField="id"
        emptyMessage="No orders found"
      />

      {/* Pagination */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-sm text-gray-500">
          Showing <span className="font-medium">1-6</span> of{" "}
          <span className="font-medium">156</span> orders
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
