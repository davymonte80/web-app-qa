"use client";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type SessionUser = {
  name?: string | null;
  email?: string | null;
  accessToken?: string | null;
};

type User = {
  id: string | number;
  name?: string | null;
  email?: string | null;
  username?: string | null;
  phone?: string | null;
  website?: string | null;
  company?: {
    name?: string | null;
    catchPhrase?: string | null;
    bs?: string | null;
  };
  address?: {
    street?: string | null;
    suite?: string | null;
    city?: string | null;
    zipcode?: string | null;
  };
};

export default function UserPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Type assertion to extend session user
  const user = session?.user as SessionUser | undefined;

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session) {
      setIsLoading(true);
      fetch("http://localhost:8000/api/users", {
        headers: { Authorization: `Bearer ${(user?.accessToken) ?? ""}` },
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to fetch users");
          }
          return res.json();
        })
        .then(setUsers)
        .catch((err) => {
          console.error("Error fetching users:", err);
          setError("Failed to load users. Please try again.");
        })
        .finally(() => setIsLoading(false));
    }
  }, [session, status, router, user?.accessToken]);

  const filteredUsers = users.filter((user) => {
    const searchTerm = search.toLowerCase();
    return (
      user.name?.toLowerCase().includes(searchTerm) ||
      user.email?.toLowerCase().includes(searchTerm) ||
      user.username?.toLowerCase().includes(searchTerm) ||
      user.phone?.toLowerCase().includes(searchTerm) ||
      user.website?.toLowerCase().includes(searchTerm) ||
      user.company?.name?.toLowerCase().includes(searchTerm) ||
      user.address?.city?.toLowerCase().includes(searchTerm)
    );
  });

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4">
            <div className="text-sm text-red-800 dark:text-red-200">{error}</div>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Users</h1>
        <div className="max-w-md">
          <input
            type="text"
            placeholder="Search users by name, email, username, phone, website, company, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {search ? "No users found matching your search." : "No users available."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {user.name}
              </h3>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <p>
                  <span className="font-medium">Username:</span> {user.username}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {user.email}
                </p>
                <p>
                  <span className="font-medium">Phone:</span> {user.phone}
                </p>
                <p>
                  <span className="font-medium">Website:</span> {user.website}
                </p>
                <p>
                  <span className="font-medium">Company:</span> {user.company?.name}
                </p>
                <p>
                  <span className="font-medium">City:</span> {user.address?.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
