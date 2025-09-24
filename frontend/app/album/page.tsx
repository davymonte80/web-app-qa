"use client";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface CustomUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  accessToken?: string;
}

interface CustomSession {
  user?: CustomUser;
}

export default function Album() {
  const { data: session, status } = useSession() as { data: CustomSession | null; status: string };
  type Album = { id: string | number; title: string };
  const [albums, setAlbums] = useState<Album[]>([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session) {
      fetch("http://localhost:8000/api/albums", {
        headers: { Authorization: `Bearer ${session?.user?.accessToken ?? ""}` },
      })
        .then((res) => res.json())
        .then(setAlbums);
    }
  }, [router, session, status]);

  const filteredAlbums = albums.filter((album) =>
    album.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search albums..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 dark:border-gray-700 dark:bg-gray-800"
      />
      <ul>
        {filteredAlbums.map((album) => (
          <li key={album.id} className="mb-2">
            {album.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
