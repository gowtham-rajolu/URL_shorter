import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import { readSession } from "../../../../lib/auth";
import Url from "../../../../models/Url";

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { short } = await params;
    const record = await Url.findOne({ short });

    if (!record) {
      return NextResponse.json({ error: "Alias not found." }, { status: 404 });
    }

    if (record.access === "private") {
      const session = readSession(request);
      if (!session || !record.ownerId || record.ownerId.toString() !== session.sub) {
        return NextResponse.json({ error: "This is a private alias. Log in with its owner's account to access it." }, { status: 403 });
      }
    }

    return NextResponse.json({ url: record.url, access: record.access });
  } catch (error) {
    console.error("Alias lookup error:", error);
    return NextResponse.json({ error: "Unable to retrieve this alias." }, { status: 500 });
  }
}
