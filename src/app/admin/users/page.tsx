import Link from "next/link";
import { Search, Eye, Mail, UserCog } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { DataTable } from "@/components/admin/DashboardStats";
import { formatPrice } from "@/lib/currency";

// Mock users data
const mockUsers = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91 98765 43210",
    role: "CUSTOMER",
    orders: 5,
    totalSpent: 425000,
    lastOrder: "2024-01-06",
    createdAt: "2023-06-15",
  },
  {
    id: "2",
    name: "Rahul Patel",
    email: "rahul@example.com",
    phone: "+91 98765 43211",
    role: "CUSTOMER",
    orders: 3,
    totalSpent: 285000,
    lastOrder: "2024-01-05",
    createdAt: "2023-08-22",
  },
  {
    id: "3",
    name: "Anita Desai",
    email: "anita@example.com",
    phone: "+91 98765 43212",
    role: "CUSTOMER",
    orders: 8,
    totalSpent: 892000,
    lastOrder: "2024-01-04",
    createdAt: "2023-03-10",
  },
  {
    id: "4",
    name: "Admin User",
    email: "admin@template.local",
    phone: "+91 98765 00000",
    role: "SUPER_ADMIN",
    orders: 0,
    totalSpent: 0,
    lastOrder: null,
    createdAt: "2023-01-01",
  },
];

export default function UsersPage() {
  const getRoleBadge = (role: string) => {
    const colors: Record<string, string> = {
      CUSTOMER: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      VENDOR: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
      ADMIN: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
      SUPER_ADMIN: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    };
    return (
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[role] || colors.CUSTOMER}`}>
        {role.replace("_", " ")}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Users
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage customers and administrators
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Total Customers</p>
          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">89</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">New This Month</p>
          <p className="mt-1 text-2xl font-bold text-green-600">12</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Active (30 days)</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">34</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500">Avg. Order Value</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">{formatPrice(45000)}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="Search by name, email or phone..."
            className="pl-10"
          />
        </div>
        <select className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
          <option value="">All Roles</option>
          <option value="CUSTOMER">Customer</option>
          <option value="VENDOR">Vendor</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>

      {/* Users Table */}
      <DataTable
        columns={[
          {
            key: "name",
            header: "User",
            render: (user) => (
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
              </div>
            ),
          },
          { key: "phone", header: "Phone" },
          {
            key: "role",
            header: "Role",
            render: (user) => getRoleBadge(user.role),
          },
          { key: "orders", header: "Orders" },
          {
            key: "totalSpent",
            header: "Total Spent",
            render: (user) => (user.totalSpent > 0 ? formatPrice(user.totalSpent) : "-"),
          },
          {
            key: "lastOrder",
            header: "Last Order",
            render: (user) => user.lastOrder || "-",
          },
          {
            key: "actions",
            header: "",
            className: "text-right",
            render: (user) => (
              <div className="flex items-center justify-end gap-2">
                <Link
                  href={`/admin/users/${user.id}`}
                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                  title="View Profile"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                <button
                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                  title="Send Email"
                >
                  <Mail className="h-4 w-4" />
                </button>
                {user.role === "CUSTOMER" && (
                  <button
                    className="rounded-md p-1.5 text-gray-400 hover:bg-amber-100 hover:text-amber-600 dark:hover:bg-amber-900/30"
                    title="Change Role"
                  >
                    <UserCog className="h-4 w-4" />
                  </button>
                )}
              </div>
            ),
          },
        ]}
        data={mockUsers}
        keyField="id"
      />

      {/* Pagination */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-sm text-gray-500">
          Showing <span className="font-medium">1-4</span> of{" "}
          <span className="font-medium">89</span> users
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
