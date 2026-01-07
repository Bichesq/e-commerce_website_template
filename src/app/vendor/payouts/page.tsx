"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import {
  Wallet,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Calendar,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// Mock payout data
const payoutStats = {
  totalEarnings: 425000,
  totalPaid: 390000,
  pendingPayout: 35000,
  nextPayoutDate: "2026-01-15",
  commissionRate: 10,
};

const payoutHistory = [
  {
    id: "PAY-001",
    amount: 48000,
    periodStart: "2025-12-01",
    periodEnd: "2025-12-15",
    status: "completed",
    transactionId: "TXN123456789",
    paidAt: "2025-12-20",
  },
  {
    id: "PAY-002",
    amount: 52000,
    periodStart: "2025-12-16",
    periodEnd: "2025-12-31",
    status: "completed",
    transactionId: "TXN123456790",
    paidAt: "2026-01-05",
  },
  {
    id: "PAY-003",
    amount: 35000,
    periodStart: "2026-01-01",
    periodEnd: "2026-01-15",
    status: "pending",
    transactionId: null,
    paidAt: null,
  },
];

const earningsByMonth = [
  { month: "Aug 2025", earnings: 38000 },
  { month: "Sep 2025", earnings: 42000 },
  { month: "Oct 2025", earnings: 45000 },
  { month: "Nov 2025", earnings: 52000 },
  { month: "Dec 2025", earnings: 58000 },
  { month: "Jan 2026", earnings: 48000 },
];

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Pending" },
  processing: { color: "bg-blue-100 text-blue-800", icon: AlertCircle, label: "Processing" },
  completed: { color: "bg-green-100 text-green-800", icon: CheckCircle, label: "Completed" },
  failed: { color: "bg-red-100 text-red-800", icon: AlertCircle, label: "Failed" },
};

export default function VendorPayouts() {
  const [showRequestModal, setShowRequestModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Payouts & Earnings
          </h1>
          <p className="mt-1 text-gray-500">
            Track your earnings and payout history
          </p>
        </div>
        <Button 
          className="gap-2 bg-emerald-600 hover:bg-emerald-700"
          disabled={payoutStats.pendingPayout < 1000}
        >
          <Wallet className="h-4 w-4" />
          Request Payout
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{payoutStats.totalEarnings.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-gray-500">All time</p>
              </div>
              <div className="rounded-full bg-emerald-100 p-3 dark:bg-emerald-900/20">
                <TrendingUp className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Paid Out</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{payoutStats.totalPaid.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-gray-500">Transferred to bank</p>
              </div>
              <div className="rounded-full bg-green-100 p-3 dark:bg-green-900/20">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Pending Payout</p>
                <p className="mt-1 text-2xl font-bold text-amber-600">
                  ₹{payoutStats.pendingPayout.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-gray-500">Available for withdrawal</p>
              </div>
              <div className="rounded-full bg-amber-100 p-3 dark:bg-amber-900/20">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Next Payout</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                  Jan 15
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Commission: {payoutStats.commissionRate}%
                </p>
              </div>
              <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900/20">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Earnings Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {earningsByMonth.map((item) => {
                const maxEarnings = Math.max(...earningsByMonth.map(e => e.earnings));
                const percentage = (item.earnings / maxEarnings) * 100;
                return (
                  <div key={item.month} className="flex items-center gap-4">
                    <span className="w-20 text-sm text-gray-500">{item.month.split(' ')[0]}</span>
                    <div className="flex-1">
                      <div className="h-8 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                    <span className="w-24 text-right text-sm font-medium text-gray-900 dark:text-white">
                      ₹{item.earnings.toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Info */}
        <Card>
          <CardHeader>
            <CardTitle>Payout Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
              <h4 className="font-medium text-blue-800 dark:text-blue-400">
                Payout Schedule
              </h4>
              <p className="mt-1 text-sm text-blue-600 dark:text-blue-300">
                Payouts are processed on the 1st and 15th of each month for the previous period's earnings.
              </p>
            </div>
            
            <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-900/20">
              <h4 className="font-medium text-amber-800 dark:text-amber-400">
                Minimum Payout
              </h4>
              <p className="mt-1 text-sm text-amber-600 dark:text-amber-300">
                Minimum payout amount is ₹1,000. Amounts below this will be carried forward.
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <h4 className="font-medium text-gray-800 dark:text-gray-200">
                Commission Rate
              </h4>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Platform commission: {payoutStats.commissionRate}% of sale amount
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payout History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Payout History</CardTitle>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Payout ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Period
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Transaction ID
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {payoutHistory.map((payout) => {
                  const statusInfo = statusConfig[payout.status as keyof typeof statusConfig];
                  const StatusIcon = statusInfo.icon;
                  return (
                    <tr
                      key={payout.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                        {payout.id}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                        {new Date(payout.periodStart).toLocaleDateString()} - {new Date(payout.periodEnd).toLocaleDateString()}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                        ₹{payout.amount.toLocaleString()}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusInfo.color}`}>
                          <StatusIcon className="h-3 w-3" />
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                        {payout.transactionId || "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
