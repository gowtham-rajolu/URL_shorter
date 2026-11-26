import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import Account from "../../../../models/Account";
import { createSessionToken, hashPassword, SESSION_COOKIE, sessionCookieOptions } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();
    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (cleanName.length < 2 || cleanName.length > 80) {
      return NextResponse.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    if (typeof password !== "string" || password.length < 8) {
      return NextResponse.json({ error: "Password must contain at least 8 characters." }, { status: 400 });
    }

    await connectDB();
    const existing = await Account.findOne({ email: cleanEmail });
    if (existing) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });

    const account = await Account.create({
      name: cleanName,
      email: cleanEmail,
      passwordHash: await hashPassword(password),
    });

    const response = NextResponse.json({
      message: "Account created successfully.",
      user: { id: account._id.toString(), name: account.name, email: account.email },
    }, { status: 201 });
    response.cookies.set(SESSION_COOKIE, createSessionToken(account), sessionCookieOptions());
    return response;
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Unable to create your account right now." }, { status: 500 });
  }
}
