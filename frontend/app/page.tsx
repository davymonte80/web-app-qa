"use client";
import Link from "next/link";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="text-center p-6 max-w-lg">
        <h1 className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-4">
          Welcome to Web App QA
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Explore a seamless experience with user management, albums, and photos
          powered by JSONPlaceholder API. Get started by logging in!
        </p>
        <Link
          href="/login"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
