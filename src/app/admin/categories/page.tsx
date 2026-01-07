"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, ChevronRight, Folder, FolderOpen } from "lucide-react";
import { Button, Input, Modal, ModalHeader, ModalBody, ModalFooter, Textarea } from "@/components/ui";

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  productCount: number;
  children?: Category[];
  isExpanded?: boolean;
}

// Mock categories with hierarchy
const mockCategories: Category[] = [
  {
    id: "1",
    name: "Rings",
    slug: "rings",
    description: "Engagement rings, wedding bands, and fashion rings",
    productCount: 24,
    children: [
      { id: "1-1", name: "Engagement Rings", slug: "engagement-rings", productCount: 8 },
      { id: "1-2", name: "Wedding Bands", slug: "wedding-bands", productCount: 10 },
      { id: "1-3", name: "Fashion Rings", slug: "fashion-rings", productCount: 6 },
    ],
  },
  {
    id: "2",
    name: "Necklaces",
    slug: "necklaces",
    description: "Chains, pendants, and statement necklaces",
    productCount: 18,
    children: [
      { id: "2-1", name: "Chain Necklaces", slug: "chain-necklaces", productCount: 7 },
      { id: "2-2", name: "Pendant Necklaces", slug: "pendant-necklaces", productCount: 11 },
    ],
  },
  {
    id: "3",
    name: "Earrings",
    slug: "earrings",
    description: "Studs, hoops, and drop earrings",
    productCount: 32,
    children: [
      { id: "3-1", name: "Stud Earrings", slug: "stud-earrings", productCount: 15 },
      { id: "3-2", name: "Hoop Earrings", slug: "hoop-earrings", productCount: 12 },
      { id: "3-3", name: "Drop Earrings", slug: "drop-earrings", productCount: 5 },
    ],
  },
  {
    id: "4",
    name: "Bracelets",
    slug: "bracelets",
    description: "Bangles, cuffs, and chain bracelets",
    productCount: 15,
  },
  {
    id: "5",
    name: "Anklets",
    slug: "anklets",
    description: "Traditional and modern anklets",
    productCount: 8,
  },
  {
    id: "6",
    name: "Coins",
    slug: "coins",
    description: "Gold coins and bars",
    productCount: 5,
  },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    parentId: "",
  });

  const toggleExpand = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, isExpanded: !cat.isExpanded } : cat
      )
    );
  };

  const openCreateModal = (parentId?: string) => {
    setEditingCategory(null);
    setFormData({ name: "", description: "", parentId: parentId || "" });
    setIsModalOpen(true);
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || "",
      parentId: "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API call would go here
    console.log("Saving category:", formData);
    setIsModalOpen(false);
  };

  const renderCategory = (category: Category, level: number = 0) => (
    <div key={category.id}>
      <div
        className={`flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900 ${
          level > 0 ? "bg-gray-50 dark:bg-gray-900/50" : ""
        }`}
        style={{ paddingLeft: `${16 + level * 24}px` }}
      >
        {/* Expand/Collapse */}
        {category.children && category.children.length > 0 ? (
          <button
            onClick={() => toggleExpand(category.id)}
            className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {category.isExpanded ? (
              <FolderOpen className="h-5 w-5 text-amber-500" />
            ) : (
              <Folder className="h-5 w-5 text-amber-500" />
            )}
          </button>
        ) : (
          <div className="w-7" />
        )}

        {/* Category Info */}
        <div className="flex-1">
          <p className="font-medium text-gray-900 dark:text-white">
            {category.name}
          </p>
          {category.description && (
            <p className="text-sm text-gray-500">{category.description}</p>
          )}
        </div>

        {/* Product Count */}
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-400">
          {category.productCount} products
        </span>

        {/* Actions */}
        <div className="flex gap-1">
          {level === 0 && (
            <button
              onClick={() => openCreateModal(category.id)}
              className="rounded-md p-1.5 text-gray-400 hover:bg-green-100 hover:text-green-600 dark:hover:bg-green-900/30"
              title="Add Subcategory"
            >
              <Plus className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => openEditModal(category)}
            className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            className="rounded-md p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Children */}
      {category.isExpanded &&
        category.children?.map((child) => renderCategory(child, level + 1))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Categories
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Organize your products with categories and subcategories
          </p>
        </div>
        <Button variant="gold" onClick={() => openCreateModal()}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      {/* Categories Tree */}
      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
        <div className="bg-gray-50 px-4 py-3 dark:bg-gray-800/50">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <div className="w-7" />
            <div className="flex-1">Category</div>
            <div>Products</div>
            <div className="w-28">Actions</div>
          </div>
        </div>
        {categories.map((category) => renderCategory(category))}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <ModalHeader>
            {editingCategory ? "Edit Category" : "Create Category"}
          </ModalHeader>
          <ModalBody className="space-y-4">
            <Input
              label="Category Name"
              placeholder="Enter category name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Textarea
              label="Description"
              placeholder="Brief description of this category"
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
            {!editingCategory && (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Parent Category (Optional)
                </label>
                <select
                  value={formData.parentId}
                  onChange={(e) =>
                    setFormData({ ...formData, parentId: e.target.value })
                  }
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                >
                  <option value="">None (Top Level)</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gold" type="submit">
              {editingCategory ? "Save Changes" : "Create Category"}
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
