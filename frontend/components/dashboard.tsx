
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  DollarSign,
  TrendingUp,
  LogOut,
  Search,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface DashboardStats {
  totalRevenue: number;
  totalUsers: number;
  growthRate: number;
}

interface UserData {
  id: string;
  name: string;
  email: string;
}

const chartData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 32000 },
  { month: "Jul", revenue: 28000 },
  { month: "Aug", revenue: 38000 },
  { month: "Sep", revenue: 35000 },
  { month: "Oct", revenue: 45000 },
  { month: "Nov", revenue: 42000 },
  { month: "Dec", revenue: 52450 },
];

const activities = [
  {
    title: "New user registered",
    description: "A new user joined InsightAI",
    time: "5 minutes ago",
  },
  {
    title: "Revenue report generated",
    description: "Monthly analytics report is ready",
    time: "20 minutes ago",
  },
  {
    title: "AI insights updated",
    description: "New business insights are available",
    time: "1 hour ago",
  },
  {
    title: "Dashboard data refreshed",
    description: "Analytics data has been updated",
    time: "2 hours ago",
  },
];

export default function Dashboard() {
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [userName, setUserName] = useState("User");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search states
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<UserData[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (!token) {
        router.replace("/login");
        return;
      }

      if (storedUser) {
        try {
          const user: UserData = JSON.parse(storedUser);
          setUserName(user.name || "User");
        } catch {
          localStorage.removeItem("user");
        }
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/stats`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load dashboard data"
          );
        }

        setStats(data.data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to connect to backend"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMobileMenuOpen(false);
    router.replace("/login");
  };

  // Close mobile drawer and navigate
  const handleNavigation = (path: string) => {
    setMobileMenuOpen(false);
    router.push(path);
  };

  // Search registered users through the backend API
  const handleSearch = async (value: string) => {
    setSearchQuery(value);
    setSearchError("");

    if (!value.trim()) {
      setSearchResults([]);
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setSearching(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users?search=${encodeURIComponent(
          value
        )}&page=1&limit=5`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.replace("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Search failed");
      }

      const results: UserData[] = (data.users || []).map(
        (user: any) => ({
          id: user._id,
          name: user.name,
          email: user.email,
        })
      );

      setSearchResults(results);
    } catch (err) {
      setSearchError(
        err instanceof Error ? err.message : "Search failed"
      );
    } finally {
      setSearching(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-700">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">
        <p className="text-red-600">
          {error || "Dashboard data unavailable"}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Try Again
        </button>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-gray-200 px-5 py-2 text-gray-700 hover:bg-gray-300"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-white p-6 md:flex">
        <h1 className="mb-10 text-2xl font-bold text-blue-600">
          InsightAI
        </h1>

        <nav className="space-y-3">
          <a
            href="/"
            className="flex items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-600"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </a>

          <a
            href="/reports"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-100"
          >
            <TrendingUp size={20} />
            Reports
          </a>

          <a
            href="/users"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-100"
          >
            <Users size={20} />
            Users
          </a>

          <a
            href="/ai-assistant"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-100"
          >
            <Sparkles size={20} />
            AI Assistant
          </a>
        </nav>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          {/* Drawer */}
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-white p-6 shadow-xl">
            <div className="mb-10 flex items-center justify-between">
              <h1 className="text-2xl font-bold text-blue-600">
                InsightAI
              </h1>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="space-y-3">
              <button
                onClick={() => handleNavigation("/")}
                className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
              >
                <LayoutDashboard size={20} />
                Dashboard
              </button>

              <button
                onClick={() => handleNavigation("/reports")}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-700 hover:bg-gray-100"
              >
                <TrendingUp size={20} />
                Reports
              </button>

              <button
                onClick={() => handleNavigation("/users")}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-700 hover:bg-gray-100"
              >
                <Users size={20} />
                Users
              </button>

              <button
                onClick={() => handleNavigation("/ai-assistant")}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-700 hover:bg-gray-100"
              >
                <Sparkles size={20} />
                AI Assistant
              </button>
            </nav>

            <div className="mt-auto border-t pt-5">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-red-600 hover:bg-red-50"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Dashboard */}
      <main className="min-w-0 flex-1 p-4 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="mt-1 rounded-lg border bg-white p-2 text-gray-700 hover:bg-gray-100 md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 md:text-3xl">
                Dashboard
              </h2>

              <p className="mt-1 text-gray-600">
                Welcome back, {userName}! Here's your analytics overview.
              </p>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                setSearchQuery("");
                setSearchResults([]);
                setSearchError("");
              }}
              className="rounded-lg border bg-white p-3 text-gray-700 hover:bg-gray-100"
              title="Search users"
              aria-label="Search users"
            >
              <Search size={20} />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-3 text-white hover:bg-red-600"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Search Panel */}
        {searchOpen && (
          <div className="relative mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search registered users by name or email..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                autoFocus
              />

              <button
                onClick={() => setSearchOpen(false)}
                className="rounded-lg bg-gray-100 px-4 py-3 font-medium text-gray-800 hover:bg-gray-200"
              >
                Close
              </button>
            </div>

            {searching && (
              <p className="mt-4 text-gray-700">
                Searching users...
              </p>
            )}

            {searchError && (
              <p className="mt-4 text-red-600">
                {searchError}
              </p>
            )}

            {!searching &&
              searchQuery.trim() &&
              !searchError && (
                <div className="mt-4">
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-gray-200">
                      {searchResults.map((user) => (
                        <div key={user.id} className="py-3">
                          <p className="font-medium text-gray-900">
                            {user.name}
                          </p>

                          <p className="text-sm text-gray-600">
                            {user.email}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-700">
                      No matching users found.
                    </p>
                  )}

                  <button
                    onClick={() => router.push("/users")}
                    className="mt-4 font-medium text-blue-700 hover:underline"
                  >
                    View all users →
                  </button>
                </div>
              )}

            {!searchQuery.trim() && (
              <p className="mt-3 text-sm text-gray-600">
                Enter a name or email to search registered users.
              </p>
            )}
          </div>
        )}

        {/* KPI Cards */}
        <section className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            icon={<DollarSign size={24} />}
            color="blue"
          />

          <StatCard
            title="Total Users"
            value={stats.totalUsers.toLocaleString()}
            icon={<Users size={24} />}
            color="purple"
          />

          <StatCard
            title="Growth Rate"
            value={`${stats.growthRate}%`}
            icon={<TrendingUp size={24} />}
            color="green"
          />
        </section>

        {/* Revenue Chart */}
        <section className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800">
              Revenue Analytics
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Monthly revenue overview
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#2563eb"
                      stopOpacity={0.3}
                    />

                    <stop
                      offset="100%"
                      stopColor="#2563eb"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7eb"
                />

                <XAxis
                  dataKey="month"
                  tick={{ fill: "#374151" }}
                />

                <YAxis tick={{ fill: "#374151" }} />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    color: "#111827",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Activity and AI Insights */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-6 text-xl font-semibold text-gray-800">
              Recent Activity
            </h3>

            <div className="space-y-5">
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex gap-4 border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-blue-500" />

                  <div>
                    <p className="font-medium text-gray-800">
                      {activity.title}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {activity.description}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                <Sparkles size={24} />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  AI Insights
                </h3>

                <p className="text-sm text-gray-600">
                  Intelligent business overview
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-purple-50 p-5">
              <p className="font-medium text-purple-800">
                Business Growth Overview
              </p>

              <p className="mt-3 text-sm leading-6 text-purple-700">
                Your current dashboard shows a growth rate of{" "}
                {stats.growthRate}%. Explore the AI Assistant to
                generate further business insights.
              </p>
            </div>

            <button
              onClick={() => router.push("/ai-assistant")}
              className="mt-5 w-full rounded-lg bg-purple-600 px-4 py-3 font-medium text-white hover:bg-purple-700"
            >
              Explore AI Insights
            </button>
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-gray-500">
          InsightAI Analytics Dashboard © 2026
        </footer>
      </main>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: "blue" | "purple" | "green";
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    green: "bg-green-100 text-green-600",
  };

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-medium text-gray-700">{title}</p>

        <div className={`rounded-xl p-3 ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>

      <h3 className="text-3xl font-bold text-gray-800">
        {value}
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        Live API data
      </p>
    </div>
  );
}
