import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

// 🔹 GET: fetch long URL from short code
export const GET = async (req) => {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const short = searchParams.get("short");

    if (!short) {
      // If no short param, return all URLs (optional)
      const all = await User.find();
      return NextResponse.json(all);
    }

    const found = await User.findOne({ short });
    if (!found) {
      return NextResponse.json({ error: "Short URL not found" }, { status: 404 });
    }

    return NextResponse.json({ url: found.url });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};

// 🔹 POST: create new short URL
export const POST = async (req) => {
  try {
    await connectDB();
    const { url, short } = await req.json();

    if (!url || !short) {
      return NextResponse.json({ error: "url and short are required" }, { status: 400 });
    }

    const newUser = new User({ url, short });
    await newUser.save();

    return NextResponse.json({ message: "Short URL created", user: newUser });
  } catch (error) {
    // Handle duplicate short error
    if (error.code === 11000) {
      return NextResponse.json({ error: "Short code already exists" }, { status: 409 });
    }

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};
