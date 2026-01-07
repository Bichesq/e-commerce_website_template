"use client";

import { useState } from "react";
import { Search, AlertTriangle, Package, Plus, Minus, Save } from "lucide-react";
import { Button, Input, Modal, ModalHeader, ModalBody, ModalFooter, Textarea } from "@/components/ui";
import { DataTable } from "@/components/admin/DashboardStats";

// Mock inventory data
const mockInventory = [
  { id: "1", sku: "SKU-CLASSIC-GOLD-RING", product: "Classic Gold Wedding Ring", stock: 10, lowThreshold: 5, reserved: 2, status: "normal" },
  { id: "2", sku: "SKU-DIAMOND-SOLITAIRE", product: "Diamond Solitaire Ring", stock: 2, lowThreshold: 5, reserved: 1, status: "low" },
  { id: "3", sku: "SKU-TRADITIONAL-NECKLACE", product: "Traditional Gold Necklace", stock: 1, lowThreshold: 3, reserved: 0, status: "critical" },
  { id: "4", sku: "SKU-GOLD-STUD", product: "Gold Stud Earrings", stock: 15, lowThreshold: 5, reserved: 0, status: "normal" },
  { id: "5", sku: "SKU-GOLD-BANGLE-SET", product: "Gold Bangle Set", stock: 8, lowThreshold: 5, reserved: 3, status: "normal" },
  { id: "6", sku: "SKU-GOLD-CHAIN-22K", product: "Gold Chain 22K", stock: 3, lowThreshold: 10, reserved: 0, status: "low" },
  { id: "7", sku: "SKU-ANTIQUE-PENDANT", product: "Antique Gold Pendant", stock: 0, lowThreshold: 3, reserved: 0, status: "out" },
];

export default function InventoryPage() {
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<typeof mockInventory[0] | null>(null);
  const [adjustmentData, setAdjustmentData] = useState({
    quantity: 0,
    type: "add" as "add" | "remove",
    reason: "",
  });

  const openAdjustModal = (item: typeof mockInventory[0]) => {
    setSelectedItem(item);
    setAdjustmentData({ quantity: 0, type: "add", reason: "" });
    setIsAdjustModalOpen(true);
  };

  const handleAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Adjusting inventory:", selectedItem?.id, adjustmentData);
    setIsAdjustModalOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "low":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "critical":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      case "out":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "normal":
        return "In Stock";
      case "low":
        return "Low Stock";
      case "critical":
        return "Critical";
      case "out":
        return "Out of Stock";
      default:
        return status;
    }
  };

  const lowStockCount = mockInventory.filter((i) => i.status === "low" || i.status === "critical").length;
  const outOfStockCount = mockInventory.filter((i) => i.status === "out").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Inventory Management
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Track and manage your product stock levels
        </p>
      </div>

      {/* Alert Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-xl border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900/50 dark:bg-yellow-900/20">
          <div className="rounded-full bg-yellow-100 p-2 dark:bg-yellow-900/50">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
              Low Stock Items
            </p>
            <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
              {lowStockCount}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-900/20">
          <div className="rounded-full bg-red-100 p-2 dark:bg-red-900/50">
            <Package className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-red-800 dark:text-red-200">
              Out of Stock
            </p>
            <p className="text-2xl font-bold text-red-900 dark:text-red-100">
              {outOfStockCount}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-900/50 dark:bg-green-900/20">
          <div className="rounded-full bg-green-100 p-2 dark:bg-green-900/50">
            <Package className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Total SKUs
            </p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">
              {mockInventory.length}
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="Search by SKU or product name..."
            className="pl-10"
          />
        </div>
        <select className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800">
          <option value="">All Status</option>
          <option value="normal">In Stock</option>
          <option value="low">Low Stock</option>
          <option value="critical">Critical</option>
          <option value="out">Out of Stock</option>
        </select>
      </div>

      {/* Inventory Table */}
      <DataTable
        columns={[
          { key: "sku", header: "SKU" },
          {
            key: "product",
            header: "Product",
            render: (item) => (
              <span className="font-medium text-gray-900 dark:text-white">
                {item.product}
              </span>
            ),
          },
          {
            key: "stock",
            header: "Available",
            render: (item) => (
              <span className={item.stock <= item.lowThreshold ? "font-semibold text-red-600" : ""}>
                {item.stock}
              </span>
            ),
          },
          { key: "reserved", header: "Reserved" },
          { key: "lowThreshold", header: "Low Threshold" },
          {
            key: "status",
            header: "Status",
            render: (item) => (
              <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(item.status)}`}>
                {getStatusLabel(item.status)}
              </span>
            ),
          },
          {
            key: "actions",
            header: "",
            className: "text-right",
            render: (item) => (
              <Button
                variant="outline"
                size="sm"
                onClick={() => openAdjustModal(item)}
              >
                Adjust Stock
              </Button>
            ),
          },
        ]}
        data={mockInventory}
        keyField="id"
      />

      {/* Stock Adjustment Modal */}
      <Modal
        isOpen={isAdjustModalOpen}
        onClose={() => setIsAdjustModalOpen(false)}
        size="md"
      >
        <form onSubmit={handleAdjustment}>
          <ModalHeader>Adjust Stock</ModalHeader>
          <ModalBody className="space-y-4">
            {selectedItem && (
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedItem.product}
                </p>
                <p className="text-sm text-gray-500">
                  SKU: {selectedItem.sku} | Current Stock: {selectedItem.stock}
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setAdjustmentData({ ...adjustmentData, type: "add" })}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                  adjustmentData.type === "add"
                    ? "border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20"
                    : "border-gray-200 hover:border-gray-300 dark:border-gray-700"
                }`}
              >
                <Plus className="h-5 w-5" />
                Add Stock
              </button>
              <button
                type="button"
                onClick={() => setAdjustmentData({ ...adjustmentData, type: "remove" })}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                  adjustmentData.type === "remove"
                    ? "border-red-500 bg-red-50 text-red-700 dark:bg-red-900/20"
                    : "border-gray-200 hover:border-gray-300 dark:border-gray-700"
                }`}
              >
                <Minus className="h-5 w-5" />
                Remove Stock
              </button>
            </div>

            <Input
              label="Quantity"
              type="number"
              min="1"
              required
              value={adjustmentData.quantity || ""}
              onChange={(e) =>
                setAdjustmentData({
                  ...adjustmentData,
                  quantity: parseInt(e.target.value) || 0,
                })
              }
            />

            <Textarea
              label="Reason"
              placeholder="Enter reason for adjustment..."
              required
              value={adjustmentData.reason}
              onChange={(e) =>
                setAdjustmentData({ ...adjustmentData, reason: e.target.value })
              }
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" type="button" onClick={() => setIsAdjustModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant={adjustmentData.type === "add" ? "gold" : "destructive"}
              type="submit"
            >
              <Save className="mr-2 h-4 w-4" />
              {adjustmentData.type === "add" ? "Add" : "Remove"} {adjustmentData.quantity || 0} Units
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
