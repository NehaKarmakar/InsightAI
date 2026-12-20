
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Failed to load users");
        }

        setUsers(data.users || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [router]);

  const filteredUsers = useMemo(() => {
    let result = [...users];

    // Search by name or email
    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    // Filter by registration period
    if (dateFilter !== "all") {
      const now = new Date();
      const cutoff = new Date();

      if (dateFilter === "7days") {
        cutoff.setDate(now.getDate() - 7);
      } else if (dateFilter === "30days") {
        cutoff.setDate(now.getDate() - 30);
      } else if (dateFilter === "year") {
        cutoff.setFullYear(now.getFullYear() - 1);
      }

      result = result.filter(
        (user) => new Date(user.createdAt) >= cutoff
      );
    }

    // Sort users
    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
    } else if (sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
      );
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [users, search, dateFilter, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, dateFilter, sortBy]);

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <button
        onClick={() => router.push("/")}
        className="mb-6 font-medium text-blue-700 hover:text-blue-900 hover:underline"
      >
        ← Back to Dashboard
      </button>

      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Users
      </h1>

      <p className="mb-8 text-gray-700">
        Manage and explore registered InsightAI users.
      </p>

      <div className="mb-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="font-medium text-gray-700">
            Total Registered Users
          </p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {loading ? "..." : users.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="font-medium text-gray-700">
            Matching Users
          </p>
          <h2 className="mt-2 text-3xl font-bold text-indigo-700">
            {loading ? "..." : filteredUsers.length}
          </h2>
        </div>
      </div>

      <div className="mb-6 grid gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-3">
        <div>
          <label className="mb-2 block font-medium text-gray-800">
            Search Users
          </label>
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-800">
            Filter Registration
          </label>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-indigo-500"
          >
            <option value="all">All Users</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="year">Last Year</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium text-gray-800">
            Sort Users
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-indigo-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900">
            All Users
          </h2>
          <p className="mt-1 text-gray-700">
            Registered accounts from MongoDB
          </p>
        </div>

        {loading ? (
          <p className="p-8 text-center text-gray-800">
            Loading users...
          </p>
        ) : error ? (
          <p className="p-8 text-center text-red-700">
            {error}
          </p>
        ) : filteredUsers.length === 0 ? (
          <p className="p-8 text-center text-gray-800">
            No matching users found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100 text-gray-900">
                <tr>
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Joined Date</th>
                </tr>
              </thead>

              <tbody>
                {paginatedUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-t border-gray-200 text-gray-800 hover:bg-gray-50"
                  >
                    <td className="p-4 font-medium text-gray-900">
                      {user.name}
                    </td>
                    <td className="p-4 text-gray-800">
                      {user.email}
                    </td>
                    <td className="p-4 text-gray-800">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && filteredUsers.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 p-5 sm:flex-row">
            <p className="text-sm text-gray-700">
              Showing{" "}
              {(currentPage - 1) * usersPerPage + 1}–
              {Math.min(
                currentPage * usersPerPage,
                filteredUsers.length
              )}{" "}
              of {filteredUsers.length} users
            </p>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-800 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <span className="flex items-center font-medium text-gray-800">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                disabled={currentPage === totalPages}
                className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-800 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
