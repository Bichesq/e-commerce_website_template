"use client";

import { useState } from "react";
import { Save, Store, Mail, CreditCard, Bell } from "lucide-react";
import { Button, Input, Textarea, Select } from "@/components/ui";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);

  const [generalSettings, setGeneralSettings] = useState({
    storeName: "Your Store Name",
    storeEmail: "support@yourstore.com",
    storePhone: "+91 98765 43210",
    storeAddress: "123 Jewelry Street, Mumbai, Maharashtra 400001",
    taxRate: 3,
    currency: "INR",
  });

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 10000,
    baseShippingRate: 150,
    expressShippingRate: 500,
    processingDays: 2,
  });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const tabs = [
    { id: "general", label: "General", icon: Store },
    { id: "shipping", label: "Shipping", icon: CreditCard },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "email", label: "Email", icon: Mail },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Configure your store settings
          </p>
        </div>
        <Button variant="gold" onClick={handleSave} isLoading={isSaving}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <nav className="space-y-1 rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-gray-900">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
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
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "general" && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
                General Settings
              </h2>
              <div className="space-y-4">
                <Input
                  label="Store Name"
                  value={generalSettings.storeName}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, storeName: e.target.value })
                  }
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Store Email"
                    type="email"
                    value={generalSettings.storeEmail}
                    onChange={(e) =>
                      setGeneralSettings({ ...generalSettings, storeEmail: e.target.value })
                    }
                  />
                  <Input
                    label="Store Phone"
                    value={generalSettings.storePhone}
                    onChange={(e) =>
                      setGeneralSettings({ ...generalSettings, storePhone: e.target.value })
                    }
                  />
                </div>
                <Textarea
                  label="Store Address"
                  rows={2}
                  value={generalSettings.storeAddress}
                  onChange={(e) =>
                    setGeneralSettings({ ...generalSettings, storeAddress: e.target.value })
                  }
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Tax Rate (%)"
                    type="number"
                    step="0.1"
                    value={generalSettings.taxRate}
                    onChange={(e) =>
                      setGeneralSettings({
                        ...generalSettings,
                        taxRate: parseFloat(e.target.value) || 0,
                      })
                    }
                    helperText="GST rate for gold jewelry"
                  />
                  <Select
                    label="Default Currency"
                    value={generalSettings.currency}
                    onChange={(e) =>
                      setGeneralSettings({ ...generalSettings, currency: e.target.value })
                    }
                    options={[
                      { value: "INR", label: "Indian Rupee (₹)" },
                      { value: "USD", label: "US Dollar ($)" },
                      { value: "EUR", label: "Euro (€)" },
                      { value: "GBP", label: "British Pound (£)" },
                    ]}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
                Shipping Settings
              </h2>
              <div className="space-y-4">
                <Input
                  label="Free Shipping Threshold (₹)"
                  type="number"
                  value={shippingSettings.freeShippingThreshold}
                  onChange={(e) =>
                    setShippingSettings({
                      ...shippingSettings,
                      freeShippingThreshold: parseInt(e.target.value) || 0,
                    })
                  }
                  helperText="Orders above this amount get free shipping"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Base Shipping Rate (₹)"
                    type="number"
                    value={shippingSettings.baseShippingRate}
                    onChange={(e) =>
                      setShippingSettings({
                        ...shippingSettings,
                        baseShippingRate: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                  <Input
                    label="Express Shipping Rate (₹)"
                    type="number"
                    value={shippingSettings.expressShippingRate}
                    onChange={(e) =>
                      setShippingSettings({
                        ...shippingSettings,
                        expressShippingRate: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <Input
                  label="Processing Days"
                  type="number"
                  min="1"
                  value={shippingSettings.processingDays}
                  onChange={(e) =>
                    setShippingSettings({
                      ...shippingSettings,
                      processingDays: parseInt(e.target.value) || 1,
                    })
                  }
                  helperText="Business days to process orders before shipping"
                />
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
                Notification Settings
              </h2>
              <div className="space-y-4">
                {[
                  { id: "newOrder", label: "New Order", description: "Get notified when a new order is placed" },
                  { id: "lowStock", label: "Low Stock Alert", description: "Get notified when product stock is low" },
                  { id: "newQuery", label: "New Customer Query", description: "Get notified when a customer submits a query" },
                  { id: "orderStatus", label: "Order Status Update", description: "Notify customers about order status changes" },
                ].map((notification) => (
                  <div
                    key={notification.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700"
                  >
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {notification.label}
                      </p>
                      <p className="text-sm text-gray-500">{notification.description}</p>
                    </div>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input type="checkbox" defaultChecked className="peer sr-only" />
                      <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-amber-500 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-amber-800" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "email" && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-white">
                Email Settings
              </h2>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="SMTP Host"
                    placeholder="smtp.gmail.com"
                  />
                  <Input
                    label="SMTP Port"
                    type="number"
                    placeholder="587"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="SMTP Username"
                    placeholder="your-email@gmail.com"
                  />
                  <Input
                    label="SMTP Password"
                    type="password"
                    placeholder="••••••••"
                  />
                </div>
                <Input
                  label="From Email"
                  type="email"
                  placeholder="noreply@goldstore.com"
                />
                <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Tip:</strong> For Gmail, use an App Password instead of your regular password.
                    Enable 2FA and generate an app password from your Google account settings.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
