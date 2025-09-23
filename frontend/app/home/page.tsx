"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface CustomSession {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    accessToken?: string;
  };
}

export default function Home() {
  const { data: session, status } = useSession() as { data: CustomSession | null; status: string };
  const [summary, setSummary] = useState({ users: 0, albums: 0, photos: 0 });
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session) {
      Promise.all([
        fetch("/api/users", {
          headers: { Authorization: `Bearer ${session?.user?.accessToken}` },
        }),
        fetch("/api/albums", {
          headers: { Authorization: `Bearer ${session.user?.accessToken}` },
        }),
        fetch("/api/photos", {
          headers: { Authorization: `Bearer ${session.user?.accessToken}` },
        }),
      ])
        .then((responses) => Promise.all(responses.map((r) => r.json())))
        .then(([users, albums, photos]) => {
          setSummary({
            users: users.length,
            albums: albums.length,
            photos: photos.length,
          });
        });
    }
  }, [session, status, router]);

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-100 p-4 dark:bg-blue-900">
          <h2>Users</h2>
          <p>{summary.users}</p>
        </div>
        <div className="bg-green-100 p-4 dark:bg-green-900">
          <h2>Albums</h2>
          <p>{summary.albums}</p>
        </div>
        <div className="bg-red-100 p-4 dark:bg-red-900">
          <h2>Photos</h2>
          <p>{summary.photos}</p>
        </div>
      </div>
    </div>
  );
}
