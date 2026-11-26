import { NextResponse } from "next/server";
import { expiredCookieOptions, SESSION_COOKIE } from "../../../../lib/auth";

export async function POST() {
  const response = NextResponse.json({ message: "Logged out successfully." });
  response.cookies.set(SESSION_COOKIE, "", expiredCookieOptions());
  return response;
}
