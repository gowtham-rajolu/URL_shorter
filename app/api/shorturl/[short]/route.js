import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import User from "../../../../models/User";

export const GET = async (req, { params }) => {
  try {
    await connectDB();

    const { short } = await params; 
    const user = await User.findOne({ short });

    if (!user) {
      return NextResponse.json({ error: "Short URL not found" }, { status: 404 });
    }
    return NextResponse.json({ url: user.url });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};
