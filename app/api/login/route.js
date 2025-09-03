// app/api/login/route.js
import api from "@/utils/api";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    // Call the external login API
    const {data} = await api.post(
      "/yeshtery/token",
      {
        email,
        password,
        isEmployee: true,
      }
    );



    // Create response and set HttpOnly cookie
    const response = NextResponse.json({ success: true });
    response.cookies.set("token", data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 3600,
    });

    console.log("Login successful, token set in cookie");
    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
