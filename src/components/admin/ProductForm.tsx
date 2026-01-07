"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Trash2, ImagePlus, X, GripVertical } from "lucide-react";
import { Button, Input, Textarea, Select } from "@/components/ui";

// Mock data
const mockCategories = [
  { value: "rings", label: "Rings" },
  { value: "necklaces", label: "Necklaces" },
  { value: "earrings", label: "Earrings" },
  { value: "bracelets", label: "Bracelets" },
  { value: "anklets", label: "Anklets" },
  { value: "coins", label: "Coins" },
];

const mockProductTypes = [
  { value: "jewelry", label: "Jewelry" },
  { value: "apparel", label: "Apparel" },
];

// Dynamic attributes based on product type
const attributesByType: Record<string, Array<{
  name: string;
  slug: string;
  type: string;
  required: boolean;
  options?: string[];
  unit?: string;
}>> = {
  jewelry: [
    { name: "Gold Purity", slug: "gold_purity", type: "select", required: true, options: ["22K", "24K", "18K", "14K"] },
    { name: "Weight", slug: "weight", type: "number", required: true, unit: "grams" },
    { name: "Stone Type", slug: "stone_type", type: "select", required: false, options: ["None", "Diamond", "Ruby", "Emerald", "Sapphire", "Pearl"] },
    { name: "Stone Weight", slug: "stone_weight", type: "number", required: false, unit: "carats" },
    { name: "Hallmark", slug: "hallmark", type: "boolean", required: false },
  ],
  apparel: [
    { name: "Size", slug: "size", type: "select", required: true, options: ["XS", "S", "M", "L", "XL", "XXL"] },
    { name: "Color", slug: "color", type: "color", required: true },
    { name: "Material", slug: "material", type: "select", required: true, options: ["Cotton", "Silk", "Wool", "Polyester", "Linen"] },
  ],
};

interface ProductFormProps {
  mode: "create" | "edit";
  initialData?: {
    name: string;
    productTypeId: string;
    categoryId: string;
    description: string;
    basePrice: number;
    salePrice?: number;
    status: string;
    attributes: Record<string, string | number | boolean>;
  };
}

export function ProductForm({ mode, initialData }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState(initialData?.productTypeId || "");
  
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    productTypeId: initialData?.productTypeId || "",
    categoryId: initialData?.categoryId || "",
    description: initialData?.description || "",
    basePrice: initialData?.basePrice || 0,
    salePrice: initialData?.salePrice || undefined,
    status: initialData?.status || "DRAFT",
    attributes: initialData?.attributes || {},
  });

  const [images, setImages] = useState<string[]>([]);

  const handleTypeChange = (typeId: string) => {
    setSelectedType(typeId);
    setFormData((prev) => ({
      ...prev,
      productTypeId: typeId,
      attributes: {},
    }));
  };

  const handleAttributeChange = (slug: string, value: string | number | boolean) => {
    setFormData((prev) => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [slug]: value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // API call would go here
      console.log("Submitting:", formData);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      router.push("/admin/products");
    } catch (error) {
      console.error("Failed to save product:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const currentAttributes = attributesByType[selectedType] || [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/products"
            className="rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {mode === "create" ? "Add Product" : "Edit Product"}
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {mode === "create"
                ? "Create a new product in your catalog"
                : "Update product information"}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" type="button" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button variant="gold" type="submit" isLoading={isLoading}>
            <Save className="mr-2 h-4 w-4" />
            {mode === "create" ? "Create Product" : "Save Changes"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Information */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Basic Information
            </h2>
            <div className="space-y-4">
              <Input
                label="Product Name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <Textarea
                label="Description"
                placeholder="Describe your product..."
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          {/* Images */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Product Images
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-square rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
                >
                  <button
                    type="button"
                    onClick={() => setImages(images.filter((_, i) => i !== index))}
                    className="absolute -right-2 -top-2 hidden rounded-full bg-red-500 p-1 text-white group-hover:block"
                  >
                    <X className="h-3 w-3" />
                  </button>
                  <div className="absolute left-2 top-2 cursor-move">
                    <GripVertical className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  // In real app, open file picker
                  setImages([...images, `/placeholder-${images.length + 1}.jpg`]);
                }}
                className="flex aspect-square flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 transition-colors hover:border-amber-500 hover:bg-amber-50 hover:text-amber-600 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-amber-500 dark:hover:bg-amber-900/20"
              >
                <ImagePlus className="h-8 w-8" />
                <span className="mt-2 text-xs">Add Image</span>
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Drag images to reorder. First image will be the primary image.
            </p>
          </div>

          {/* Dynamic Attributes */}
          {selectedType && currentAttributes.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Product Attributes
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {currentAttributes.map((attr) => (
                  <div key={attr.slug}>
                    {attr.type === "select" && attr.options && (
                      <Select
                        label={attr.name}
                        required={attr.required}
                        value={String(formData.attributes[attr.slug] || "")}
                        onChange={(e) => handleAttributeChange(attr.slug, e.target.value)}
                        options={attr.options.map((opt) => ({ value: opt, label: opt }))}
                        placeholder={`Select ${attr.name}`}
                      />
                    )}
                    {attr.type === "number" && (
                      <Input
                        label={`${attr.name}${attr.unit ? ` (${attr.unit})` : ""}`}
                        type="number"
                        step="0.01"
                        required={attr.required}
                        value={String(formData.attributes[attr.slug] || "")}
                        onChange={(e) =>
                          handleAttributeChange(attr.slug, parseFloat(e.target.value) || 0)
                        }
                        placeholder={`Enter ${attr.name.toLowerCase()}`}
                      />
                    )}
                    {attr.type === "boolean" && (
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={attr.slug}
                          checked={Boolean(formData.attributes[attr.slug])}
                          onChange={(e) => handleAttributeChange(attr.slug, e.target.checked)}
                          className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                        />
                        <label
                          htmlFor={attr.slug}
                          className="text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                          {attr.name}
                        </label>
                      </div>
                    )}
                    {attr.type === "color" && (
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                          {attr.name}
                          {attr.required && <span className="ml-1 text-red-500">*</span>}
                        </label>
                        <input
                          type="color"
                          value={String(formData.attributes[attr.slug] || "#000000")}
                          onChange={(e) => handleAttributeChange(attr.slug, e.target.value)}
                          className="h-10 w-full cursor-pointer rounded-md border border-gray-300"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status & Organization */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Organization
            </h2>
            <div className="space-y-4">
              <Select
                label="Status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                options={[
                  { value: "DRAFT", label: "Draft" },
                  { value: "ACTIVE", label: "Active" },
                  { value: "INACTIVE", label: "Inactive" },
                ]}
              />
              <Select
                label="Product Type"
                required
                value={formData.productTypeId}
                onChange={(e) => handleTypeChange(e.target.value)}
                options={mockProductTypes}
                placeholder="Select product type"
              />
              <Select
                label="Category"
                required
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                options={mockCategories}
                placeholder="Select category"
              />
            </div>
          </div>

          {/* Pricing */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Pricing
            </h2>
            <div className="space-y-4">
              <Input
                label="Base Price (₹)"
                type="number"
                required
                value={formData.basePrice || ""}
                onChange={(e) =>
                  setFormData({ ...formData, basePrice: parseFloat(e.target.value) || 0 })
                }
                placeholder="0.00"
              />
              <Input
                label="Sale Price (₹)"
                type="number"
                value={formData.salePrice || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    salePrice: e.target.value ? parseFloat(e.target.value) : undefined,
                  })
                }
                placeholder="0.00"
                helperText="Leave empty if not on sale"
              />
              {formData.salePrice && formData.basePrice && formData.salePrice < formData.basePrice && (
                <p className="text-sm text-green-600">
                  {Math.round(((formData.basePrice - formData.salePrice) / formData.basePrice) * 100)}% discount
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
