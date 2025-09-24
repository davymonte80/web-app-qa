"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Photo() {
  interface SessionUser {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    accessToken?: string;
  }
  interface Session {
    user?: SessionUser;
  }
  const { data: session, status } = useSession() as { data: Session | null; status: string };
  type Photo = { id: string; title: string };
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session) {
      fetch("http://localhost:8000/api/photos", {
        headers: {
          Authorization: `Bearer ${
            session?.user?.accessToken || ""
          }`,
        },
      })
        .then((res) => res.json())
        .then(setPhotos);
    }
  }, [router, session, status]);

  const filteredPhotos = photos.filter((photo) =>
    photo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search photos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 dark:border-gray-700 dark:bg-gray-800"
      />
      <ul>
        {filteredPhotos.map((photo) => (
          <li key={photo.id} className="mb-2">
            {photo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
