"use client";
import { signIn } from "next-auth/react";

export default function Login() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    await signIn("credentials", {
      username: (form.elements.namedItem("username") as HTMLInputElement).value,
      password: (form.elements.namedItem("password") as HTMLInputElement).value,
      redirect: true,
      callbackUrl: "/home",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <input
        name="username"
        placeholder="Username"
        className="border p-2 dark:border-gray-700"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className="border p-2 dark:border-gray-700"
      />
      <button type="submit" className="bg-blue-500 text-white p-2">
        Login
      </button>
    </form>
  );
}
