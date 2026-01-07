"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Copy, Check } from "lucide-react";
import { Button, Input, Modal, ModalHeader, ModalBody, ModalFooter, Textarea, Select } from "@/components/ui";
import { DataTable } from "@/components/admin/DashboardStats";
import { formatPrice } from "@/lib/currency";

// Mock coupons data
const mockCoupons = [
  {
    id: "1",
    code: "WELCOME10",
    description: "10% off for new customers",
    type: "PERCENTAGE",
    value: 10,
    minOrderValue: 5000,
    maxDiscount: 2500,
    usageLimit: 100,
    usedCount: 45,
    isActive: true,
    expiresAt: "2024-12-31",
  },
  {
    id: "2",
    code: "FLAT500",
    description: "Flat ₹500 off on orders above ₹10,000",
    type: "FIXED",
    value: 500,
    minOrderValue: 10000,
    maxDiscount: null,
    usageLimit: 50,
    usedCount: 23,
    isActive: true,
    expiresAt: "2024-06-30",
  },
  {
    id: "3",
    code: "DIWALI2024",
    description: "15% off for Diwali celebration",
    type: "PERCENTAGE",
    value: 15,
    minOrderValue: 15000,
    maxDiscount: 5000,
    usageLimit: 200,
    usedCount: 0,
    isActive: false,
    expiresAt: null,
  },
  {
    id: "4",
    code: "FREESHIP",
    description: "Free shipping on all orders",
    type: "FREE_SHIPPING",
    value: 0,
    minOrderValue: 0,
    maxDiscount: null,
    usageLimit: null,
    usedCount: 89,
    isActive: true,
    expiresAt: null,
  },
];

export default function CouponsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<typeof mockCoupons[0] | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    description: "",
    type: "PERCENTAGE",
    value: 0,
    minOrderValue: 0,
    maxDiscount: undefined as number | undefined,
    usageLimit: undefined as number | undefined,
    expiresAt: "",
  });

  const openCreateModal = () => {
    setEditingCoupon(null);
    setFormData({
      code: "",
      description: "",
      type: "PERCENTAGE",
      value: 0,
      minOrderValue: 0,
      maxDiscount: undefined,
      usageLimit: undefined,
      expiresAt: "",
    });
    setIsModalOpen(true);
  };

  const openEditModal = (coupon: typeof mockCoupons[0]) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      description: coupon.description,
      type: coupon.type,
      value: coupon.value,
      minOrderValue: coupon.minOrderValue,
      maxDiscount: coupon.maxDiscount || undefined,
      usageLimit: coupon.usageLimit || undefined,
      expiresAt: coupon.expiresAt || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving coupon:", formData);
    setIsModalOpen(false);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "PERCENTAGE":
        return "Percentage";
      case "FIXED":
        return "Fixed Amount";
      case "FREE_SHIPPING":
        return "Free Shipping";
      default:
        return type;
    }
  };

  const formatValue = (coupon: typeof mockCoupons[0]) => {
    switch (coupon.type) {
      case "PERCENTAGE":
        return `${coupon.value}%`;
      case "FIXED":
        return formatPrice(coupon.value);
      case "FREE_SHIPPING":
        return "Free";
      default:
        return coupon.value;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Coupons
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Create and manage discount codes
          </p>
        </div>
        <Button variant="gold" onClick={openCreateModal}>
          <Plus className="mr-2 h-4 w-4" />
          Create Coupon
        </Button>
      </div>

      {/* Coupons Table */}
      <DataTable
        columns={[
          {
            key: "code",
            header: "Code",
            render: (coupon) => (
              <div className="flex items-center gap-2">
                <code className="rounded bg-gray-100 px-2 py-1 font-mono text-sm font-semibold text-gray-900 dark:bg-gray-800 dark:text-white">
                  {coupon.code}
                </code>
                <button
                  onClick={() => copyCode(coupon.code)}
                  className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                >
                  {copiedCode === coupon.code ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            ),
          },
          { key: "description", header: "Description" },
          {
            key: "type",
            header: "Type",
            render: (coupon) => (
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {getTypeLabel(coupon.type)}
              </span>
            ),
          },
          {
            key: "value",
            header: "Discount",
            render: (coupon) => (
              <span className="font-semibold text-green-600">
                {formatValue(coupon)}
              </span>
            ),
          },
          {
            key: "usage",
            header: "Usage",
            render: (coupon) => (
              <span>
                {coupon.usedCount}
                {coupon.usageLimit && ` / ${coupon.usageLimit}`}
              </span>
            ),
          },
          {
            key: "isActive",
            header: "Status",
            render: (coupon) => (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  coupon.isActive
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"
                }`}
              >
                {coupon.isActive ? "Active" : "Inactive"}
              </span>
            ),
          },
          { key: "expiresAt", header: "Expires", render: (c) => c.expiresAt || "Never" },
          {
            key: "actions",
            header: "",
            className: "text-right",
            render: (coupon) => (
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => openEditModal(coupon)}
                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button className="rounded-md p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ),
          },
        ]}
        data={mockCoupons}
        keyField="id"
      />

      {/* Create/Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} size="lg">
        <form onSubmit={handleSubmit}>
          <ModalHeader>
            {editingCoupon ? "Edit Coupon" : "Create Coupon"}
          </ModalHeader>
          <ModalBody className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Coupon Code"
                placeholder="e.g., SUMMER25"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value.toUpperCase() })
                }
                required
              />
              <Select
                label="Discount Type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                options={[
                  { value: "PERCENTAGE", label: "Percentage" },
                  { value: "FIXED", label: "Fixed Amount" },
                  { value: "FREE_SHIPPING", label: "Free Shipping" },
                ]}
              />
            </div>
            <Textarea
              label="Description"
              placeholder="Brief description of this coupon"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {formData.type !== "FREE_SHIPPING" && (
                <Input
                  label={formData.type === "PERCENTAGE" ? "Discount (%)" : "Discount Amount (₹)"}
                  type="number"
                  min="0"
                  value={formData.value || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })
                  }
                  required
                />
              )}
              <Input
                label="Minimum Order Value (₹)"
                type="number"
                min="0"
                value={formData.minOrderValue || ""}
                onChange={(e) =>
                  setFormData({ ...formData, minOrderValue: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {formData.type === "PERCENTAGE" && (
                <Input
                  label="Max Discount (₹)"
                  type="number"
                  min="0"
                  value={formData.maxDiscount || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maxDiscount: e.target.value ? parseFloat(e.target.value) : undefined,
                    })
                  }
                  helperText="Optional cap"
                />
              )}
              <Input
                label="Usage Limit"
                type="number"
                min="1"
                value={formData.usageLimit || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    usageLimit: e.target.value ? parseInt(e.target.value) : undefined,
                  })
                }
                helperText="Leave empty for unlimited"
              />
              <Input
                label="Expiry Date"
                type="date"
                value={formData.expiresAt}
                onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                helperText="Leave empty for no expiry"
              />
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gold" type="submit">
              {editingCoupon ? "Save Changes" : "Create Coupon"}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
