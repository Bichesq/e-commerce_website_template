import Link from "next/link";
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { DataTable, StatusBadge } from "@/components/admin/DashboardStats";
import { formatPrice } from "@/lib/currency";

// Mock products data
const mockProducts = [
  {
    id: "1",
    name: "Classic Gold Wedding Ring",
    slug: "classic-gold-wedding-ring",
    category: "Rings",
    price: 45000,
    stock: 10,
    status: "ACTIVE",
    image: null,
  },
  {
    id: "2",
    name: "Diamond Solitaire Ring",
    slug: "diamond-solitaire-ring",
    category: "Rings",
    price: 125000,
    stock: 2,
    status: "ACTIVE",
    image: null,
  },
  {
    id: "3",
    name: "Traditional Gold Necklace",
    slug: "traditional-gold-necklace",
    category: "Necklaces",
    price: 285000,
    stock: 1,
    status: "ACTIVE",
    image: null,
  },
  {
    id: "4",
    name: "Gold Stud Earrings",
    slug: "gold-stud-earrings",
    category: "Earrings",
    price: 18000,
    stock: 15,
    status: "ACTIVE",
    image: null,
  },
  {
    id: "5",
    name: "Gold Bangle Set",
    slug: "gold-bangle-set",
    category: "Bracelets",
    price: 165000,
    stock: 8,
    status: "ACTIVE",
    image: null,
  },
  {
    id: "6",
    name: "Antique Gold Pendant",
    slug: "antique-gold-pendant",
    category: "Necklaces",
    price: 35000,
    stock: 0,
    status: "OUT_OF_STOCK",
    image: null,
  },
  {
    id: "7",
    name: "Diamond Drop Earrings",
    slug: "diamond-drop-earrings",
    category: "Earrings",
    price: 95000,
    stock: 5,
    status: "DRAFT",
    image: null,
  },
];

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your product catalog
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button variant="gold">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="Search products..."
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <select className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
            <option value="">All Categories</option>
            <option value="rings">Rings</option>
            <option value="necklaces">Necklaces</option>
            <option value="earrings">Earrings</option>
            <option value="bracelets">Bracelets</option>
          </select>
          <select className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
            <option value="">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="DRAFT">Draft</option>
            <option value="INACTIVE">Inactive</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
          </select>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Products Table */}
      <DataTable
        columns={[
          {
            key: "name",
            header: "Product",
            render: (item) => (
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-gray-100 dark:bg-gray-800" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">{item.category}</p>
                </div>
              </div>
            ),
          },
          {
            key: "price",
            header: "Price",
            render: (item) => formatPrice(item.price),
          },
          {
            key: "stock",
            header: "Stock",
            render: (item) => (
              <span
                className={
                  item.stock <= 5
                    ? "font-semibold text-red-600"
                    : "text-gray-700 dark:text-gray-300"
                }
              >
                {item.stock}
              </span>
            ),
          },
          {
            key: "status",
            header: "Status",
            render: (item) => (
              <StatusBadge status={item.status} variant="product" />
            ),
          },
          {
            key: "actions",
            header: "",
            className: "text-right",
            render: (item) => (
              <div className="flex items-center justify-end gap-2">
                <Link
                  href={`/admin/products/${item.id}`}
                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                <Link
                  href={`/admin/products/${item.id}/edit`}
                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <button className="rounded-md p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ),
          },
        ]}
        data={mockProducts}
        keyField="id"
        emptyMessage="No products found"
      />

      {/* Pagination */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
        <p className="text-sm text-gray-500">
          Showing <span className="font-medium">1-7</span> of{" "}
          <span className="font-medium">7</span> products
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
