import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { username, password } = await request.json();

  // Forward registration request to Django backend
  const res = await fetch("http://localhost:8000/api/register/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json();

  if (res.status === 201) {
    return NextResponse.json(data, { status: 201 });
  } else {
    return NextResponse.json(
      { error: data.error || "Registration failed" },
      { status: res.status }
    );
  }
}
