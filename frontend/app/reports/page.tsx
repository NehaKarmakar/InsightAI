
"use client";

import { useRouter } from "next/navigation";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 24000 },
  { month: "May", revenue: 32000 },
  { month: "Jun", revenue: 42000 },
  { month: "Jul", revenue: 52450 },
];

export default function ReportsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <button
        onClick={() => router.push("/")}
        className="mb-6 font-medium text-blue-700 hover:text-blue-900 hover:underline"
      >
        ← Back to Dashboard
      </button>

      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Reports
      </h1>

      <p className="mb-8 text-gray-700">
        Analytics and business performance overview
      </p>

      <div className="mb-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="font-medium text-gray-700">Total Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            $52,450
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="font-medium text-gray-700">Total Users</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            2,450
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="font-medium text-gray-700">Growth Rate</p>
          <h2 className="mt-2 text-2xl font-bold text-green-700">
            24.8%
          </h2>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-2 text-xl font-bold text-gray-900">
          Revenue Report
        </h2>

        <p className="mb-6 text-gray-700">
          Monthly revenue performance
        </p>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={revenueData}
              margin={{ top: 10, right: 20, left: 10, bottom: 10 }}
            >
              <CartesianGrid
                stroke="#d1d5db"
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey="month"
                tick={{ fill: "#374151", fontSize: 13 }}
                axisLine={{ stroke: "#9ca3af" }}
                tickLine={{ stroke: "#9ca3af" }}
              />

              <YAxis
                tick={{ fill: "#374151", fontSize: 13 }}
                axisLine={{ stroke: "#9ca3af" }}
                tickLine={{ stroke: "#9ca3af" }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  color: "#111827",
                }}
                labelStyle={{ color: "#111827", fontWeight: "bold" }}
                itemStyle={{ color: "#4338ca" }}
              />

              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#4338ca"
                strokeWidth={3}
                fill="#818cf8"
                fillOpacity={0.35}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          Demo report data for project presentation.
        </p>
      </div>
    </main>
  );
}
