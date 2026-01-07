"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  MapPin, 
  CreditCard, 
  Truck, 
  Check, 
  Edit,
  Plus,
  Lock
} from "lucide-react";
import { Button, Input, Select } from "@/components/ui";
import { formatPrice } from "@/lib/currency";

// Mock data
const cartSummary = {
  items: [
    { name: "Classic Gold Wedding Ring", quantity: 1, price: 45000 },
    { name: "Diamond Solitaire Ring", quantity: 1, price: 112500 },
  ],
  subtotal: 157500,
  shipping: 0,
  discount: 15750,
  total: 141750,
  coupon: "WELCOME10",
};

const savedAddresses = [
  {
    id: "1",
    name: "Home",
    fullName: "Priya Sharma",
    phone: "+91 98765 43210",
    address: "123, MG Road, Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400058",
    isDefault: true,
  },
];

type CheckoutStep = "address" | "payment" | "review";

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("address");
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    savedAddresses[0]?.id || null
  );
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>("razorpay");
  const [isProcessing, setIsProcessing] = useState(false);

  const [newAddress, setNewAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const steps = [
    { id: "address", label: "Address", icon: MapPin },
    { id: "payment", label: "Payment", icon: CreditCard },
    { id: "review", label: "Review", icon: Check },
  ];

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    // Would integrate with Razorpay here
    window.location.href = "/order-confirmation?orderId=ORD-2024-00157";
  };

  const selectedAddress = savedAddresses.find((a) => a.id === selectedAddressId);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-amber-600">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/cart" className="hover:text-amber-600">Cart</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900 dark:text-white">Checkout</span>
      </nav>

      <h1 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        Checkout
      </h1>

      {/* Steps */}
      <div className="mb-8 flex justify-center">
        <div className="flex items-center gap-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = steps.findIndex((s) => s.id === currentStep) > index;

            return (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center gap-2 rounded-full px-4 py-2 ${
                    isActive
                      ? "bg-amber-500 text-white"
                      : isCompleted
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-500 dark:bg-gray-800"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                  <span className="hidden font-medium sm:block">{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`mx-2 h-0.5 w-8 ${
                    isCompleted ? "bg-green-500" : "bg-gray-200 dark:bg-gray-700"
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Address Step */}
          {currentStep === "address" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Delivery Address
              </h2>

              {/* Saved Addresses */}
              {savedAddresses.length > 0 && !showNewAddressForm && (
                <div className="space-y-3">
                  {savedAddresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-colors ${
                        selectedAddressId === addr.id
                          ? "border-amber-500 bg-amber-50 dark:bg-amber-900/10"
                          : "border-gray-200 hover:border-gray-300 dark:border-gray-800"
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {addr.name}
                          </span>
                          {addr.isDefault && (
                            <span className="rounded bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-800">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                          {addr.fullName}, {addr.phone}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                      </div>
                      <button className="text-amber-600 hover:text-amber-700">
                        <Edit className="h-4 w-4" />
                      </button>
                    </label>
                  ))}

                  <button
                    onClick={() => setShowNewAddressForm(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 p-4 text-gray-500 hover:border-amber-500 hover:text-amber-600 dark:border-gray-700"
                  >
                    <Plus className="h-5 w-5" />
                    Add New Address
                  </button>
                </div>
              )}

              {/* New Address Form */}
              {(showNewAddressForm || savedAddresses.length === 0) && (
                <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                  <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
                    Add New Address
                  </h3>
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Input
                        label="Full Name"
                        value={newAddress.fullName}
                        onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                        required
                      />
                      <Input
                        label="Phone Number"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                        required
                      />
                    </div>
                    <Input
                      label="Address"
                      value={newAddress.address}
                      onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                      required
                    />
                    <div className="grid gap-4 sm:grid-cols-3">
                      <Input
                        label="City"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                        required
                      />
                      <Select
                        label="State"
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                        options={[
                          { value: "", label: "Select State" },
                          { value: "Maharashtra", label: "Maharashtra" },
                          { value: "Delhi", label: "Delhi" },
                          { value: "Karnataka", label: "Karnataka" },
                          { value: "Tamil Nadu", label: "Tamil Nadu" },
                        ]}
                        required
                      />
                      <Input
                        label="PIN Code"
                        value={newAddress.pincode}
                        onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  {savedAddresses.length > 0 && (
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => setShowNewAddressForm(false)}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              )}

              <Button
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() => setCurrentStep("payment")}
                disabled={!selectedAddressId && !newAddress.fullName}
              >
                Continue to Payment
              </Button>
            </div>
          )}

          {/* Payment Step */}
          {currentStep === "payment" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Payment Method
                </h2>
                <button
                  onClick={() => setCurrentStep("address")}
                  className="text-sm text-amber-600 hover:text-amber-700"
                >
                  Change Address
                </button>
              </div>

              {/* Selected Address Summary */}
              {selectedAddress && (
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Delivering to: {selectedAddress.fullName}
                  </p>
                  <p className="text-sm text-gray-500">
                    {selectedAddress.address}, {selectedAddress.city} - {selectedAddress.pincode}
                  </p>
                </div>
              )}

              {/* Payment Options */}
              <div className="space-y-3">
                {[
                  { id: "razorpay", label: "Razorpay", description: "Credit/Debit Card, UPI, Netbanking", icon: "💳" },
                  { id: "cod", label: "Cash on Delivery", description: "Pay when you receive your order", icon: "💵" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-colors ${
                      paymentMethod === method.id
                        ? "border-amber-500 bg-amber-50 dark:bg-amber-900/10"
                        : "border-gray-200 hover:border-gray-300 dark:border-gray-800"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                    />
                    <span className="text-2xl">{method.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {method.label}
                      </p>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setCurrentStep("address")}>
                  Back
                </Button>
                <Button
                  variant="gold"
                  size="lg"
                  className="flex-1"
                  onClick={() => setCurrentStep("review")}
                >
                  Review Order
                </Button>
              </div>
            </div>
          )}

          {/* Review Step */}
          {currentStep === "review" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Review Your Order
              </h2>

              {/* Order Items */}
              <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className="border-b border-gray-200 p-4 dark:border-gray-800">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Order Items ({cartSummary.items.length})
                  </h3>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-800">
                  {cartSummary.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Details */}
              {selectedAddress && (
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Delivery Address
                    </h3>
                    <button
                      onClick={() => setCurrentStep("address")}
                      className="text-sm text-amber-600 hover:text-amber-700"
                    >
                      Change
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {selectedAddress.fullName}, {selectedAddress.phone}<br />
                    {selectedAddress.address}, {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}
                  </p>
                </div>
              )}

              {/* Payment Method */}
              <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Payment Method
                  </h3>
                  <button
                    onClick={() => setCurrentStep("payment")}
                    className="text-sm text-amber-600 hover:text-amber-700"
                  >
                    Change
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {paymentMethod === "razorpay" ? "Razorpay (UPI / Cards / Netbanking)" : "Cash on Delivery"}
                </p>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setCurrentStep("payment")}>
                  Back
                </Button>
                <Button
                  variant="gold"
                  size="lg"
                  className="flex-1"
                  onClick={handlePlaceOrder}
                  isLoading={isProcessing}
                >
                  <Lock className="mr-2 h-4 w-4" />
                  Place Order • {formatPrice(cartSummary.total)}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <div className="sticky top-24 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Order Summary
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatPrice(cartSummary.subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              {cartSummary.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({cartSummary.coupon})</span>
                  <span>-{formatPrice(cartSummary.discount)}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-3 dark:border-gray-700">
                <div className="flex justify-between text-base font-semibold">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-gray-900 dark:text-white">
                    {formatPrice(cartSummary.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
              <Truck className="h-4 w-4" />
              <span>Free shipping on orders above ₹10,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
