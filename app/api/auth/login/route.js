import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import Account from "../../../../models/Account";
import { createSessionToken, verifyPassword, SESSION_COOKIE, sessionCookieOptions } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!cleanEmail || typeof password !== "string") {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    await connectDB();
    const account = await Account.findOne({ email: cleanEmail });
    if (!account || !(await verifyPassword(password, account.passwordHash))) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const response = NextResponse.json({
      message: "Logged in successfully.",
      user: { id: account._id.toString(), name: account.name, email: account.email },
    });
    response.cookies.set(SESSION_COOKIE, createSessionToken(account), sessionCookieOptions());
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Unable to log in right now." }, { status: 500 });
  }
}
