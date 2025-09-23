"use client";
import { useSession } from "next-auth/react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type SessionUser = {
  name?: string | null;
  email?: string | null;
  accessToken?: string | null;
};

export default function UserPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  type User = {
    id: string | number;
    name?: string | null;
    email?: string | null;
  };

  const [users, setUsers] = useState<User[]>([]);

  // Type assertion to extend session user
  const user = session?.user as SessionUser | undefined;

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session) {
      fetch("/api/users", {
        headers: { Authorization: `Bearer ${(user?.accessToken) ?? ""}` },
      })
        .then((res) => res.json())
        .then(setUsers);
    }
  }, [session, status, router, user?.accessToken]);

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id} className="mb-2">
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
