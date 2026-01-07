"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import {
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Building,
  Camera,
  Save,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

// Mock vendor profile data
const vendorProfile = {
  id: "vendor-001",
  businessName: "Golden Treasures",
  slug: "golden-treasures",
  description: "Premium gold and diamond jewelry crafted with excellence. Specializing in traditional and contemporary designs.",
  logo: null,
  banner: null,
  contactEmail: "contact@goldentreasures.com",
  contactPhone: "+91 98765 43210",
  address: "123 Jewelers Lane, Mumbai, Maharashtra 400001",
  gstNumber: "27AABCU9603R1ZM",
  panNumber: "AABCU9603R",
  bankName: "HDFC Bank",
  accountNumber: "501001234567890",
  ifscCode: "HDFC0001234",
  accountHolderName: "Golden Treasures Pvt Ltd",
  commissionRate: 10,
  status: "approved",
  isVerified: true,
  rating: 4.5,
  totalSales: 245000,
};

export default function VendorSettings() {
  const [activeTab, setActiveTab] = useState<"profile" | "bank" | "documents">("profile");
  const [saving, setSaving] = useState(false);

  const tabs = [
    { id: "profile" as const, label: "Store Profile", icon: Store },
    { id: "bank" as const, label: "Bank Details", icon: Building },
    { id: "documents" as const, label: "Documents", icon: Globe },
  ];

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Vendor Settings
          </h1>
          <p className="mt-1 text-gray-500">
            Manage your store profile and settings
          </p>
        </div>
        <div className="flex items-center gap-2">
          {vendorProfile.isVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
              <Store className="h-4 w-4" />
              Verified Seller
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 border-b-2 px-1 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-emerald-500 text-emerald-600"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="space-y-6">
          {/* Store Banner & Logo */}
          <Card>
            <CardHeader>
              <CardTitle>Store Branding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Banner */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Store Banner
                </label>
                <div className="relative h-40 overflow-hidden rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="secondary" className="gap-2">
                      <Camera className="h-4 w-4" />
                      Upload Banner
                    </Button>
                  </div>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Recommended: 1200x300px, JPG or PNG
                </p>
              </div>

              {/* Logo */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Store Logo
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-2xl font-bold text-white">
                    GT
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Camera className="h-4 w-4" />
                    Change Logo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Store Information */}
          <Card>
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Business Name
                  </label>
                  <Input defaultValue={vendorProfile.businessName} />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Store URL Slug
                  </label>
                  <Input defaultValue={vendorProfile.slug} disabled />
                  <p className="mt-1 text-xs text-gray-500">
                    yourstore.com/vendor/{vendorProfile.slug}
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Store Description
                </label>
                <textarea
                  rows={4}
                  defaultValue={vendorProfile.description}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Contact Email
                  </label>
                  <Input defaultValue={vendorProfile.contactEmail} type="email" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Contact Phone
                  </label>
                  <Input defaultValue={vendorProfile.contactPhone} type="tel" />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Business Address
                </label>
                <textarea
                  rows={2}
                  defaultValue={vendorProfile.address}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button 
              onClick={handleSave}
              className="gap-2 bg-emerald-600 hover:bg-emerald-700"
              disabled={saving}
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      )}

      {/* Bank Details Tab */}
      {activeTab === "bank" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bank Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-900/20">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
                  <div>
                    <p className="font-medium text-amber-800 dark:text-amber-400">
                      Bank Details Verified
                    </p>
                    <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                      Your bank details have been verified. Contact support to make changes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bank Name
                  </label>
                  <Input defaultValue={vendorProfile.bankName} disabled />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Account Holder Name
                  </label>
                  <Input defaultValue={vendorProfile.accountHolderName} disabled />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Account Number
                  </label>
                  <Input 
                    defaultValue={`****${vendorProfile.accountNumber.slice(-4)}`} 
                    disabled 
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    IFSC Code
                  </label>
                  <Input defaultValue={vendorProfile.ifscCode} disabled />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === "documents" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Business Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    GST Number
                  </label>
                  <Input defaultValue={vendorProfile.gstNumber} disabled />
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-green-600">
                    <Store className="h-3 w-3" />
                    Verified
                  </span>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    PAN Number
                  </label>
                  <Input defaultValue={vendorProfile.panNumber} disabled />
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-green-600">
                    <Store className="h-3 w-3" />
                    Verified
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <h4 className="font-medium text-gray-900 dark:text-white">
                  Commission Rate
                </h4>
                <p className="mt-1 text-2xl font-bold text-emerald-600">
                  {vendorProfile.commissionRate}%
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Platform commission on each sale
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
