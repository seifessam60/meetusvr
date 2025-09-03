import { NextResponse } from "next/server";
import { cookies } from "next/headers";
export async function POST() {
  const cookieStore = await cookies();
  cookieStore.set({
    name: "token",
    value: "",
    expires: new Date(0),
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  return NextResponse.json({ success: true, message: "Logged out" });
}
