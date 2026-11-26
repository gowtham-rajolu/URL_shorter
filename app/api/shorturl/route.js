import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import { readSession } from "../../../lib/auth";
import Url from "../../../models/Url";

export const runtime = "nodejs";

function isValidDestination(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET(request) {
  try {
    const session = readSession(request);
    if (!session) return NextResponse.json({ error: "Please log in to view your URLs." }, { status: 401 });

    await connectDB();
    const urls = await Url.find({ ownerId: session.sub }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ urls });
  } catch (error) {
    console.error("URL listing error:", error);
    return NextResponse.json({ error: "Unable to retrieve your URLs." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { url, short, access = "public" } = await request.json();
    const session = readSession(request);

    if (typeof url !== "string" || !isValidDestination(url.trim())) {
      return NextResponse.json({ error: "Enter a valid URL beginning with http:// or https://." }, { status: 400 });
    }
    if (!["public", "private"].includes(access)) {
      return NextResponse.json({ error: "Access must be public or private." }, { status: 400 });
    }
    if (access === "private" && !session) {
      return NextResponse.json({ error: "Please create an account or log in to create a private alias." }, { status: 401 });
    }

    const alias = typeof short === "string" && short.trim()
      ? short.trim()
      : randomBytes(4).toString("hex");

    if (!/^[a-zA-Z0-9_-]{3,40}$/.test(alias)) {
      return NextResponse.json({ error: "Alias must be 3–40 characters and contain only letters, numbers, hyphens or underscores." }, { status: 400 });
    }

    await connectDB();
    const created = await Url.create({
      url: url.trim(),
      short: alias,
      access,
      ownerId: session?.sub || null,
    });

    return NextResponse.json({
      message: "Alias created successfully.",
      short: created.short,
      access: created.access,
      url: created.url,
    }, { status: 201 });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "That alias is already in use. Please choose another." }, { status: 409 });
    }
    console.error("URL creation error:", error);
    return NextResponse.json({ error: "Unable to create the alias right now." }, { status: 500 });
  }
}
