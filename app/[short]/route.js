import { NextResponse } from "next/server";
import { connectDB } from "../../lib/mongodb";
import { readSession } from "../../lib/auth";
import Url from "../../models/Url";

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { short } = await params;
    const record = await Url.findOne({ short });

    if (!record) {
      return new NextResponse("Alias not found.", { status: 404 });
    }

    if (record.access === "private") {
      const session = readSession(request);
      if (!session || !record.ownerId || record.ownerId.toString() !== session.sub) {
        return new NextResponse("This is a private alias. Log in with its owner's account to access it.", { status: 403 });
      }
    }

    return NextResponse.redirect(record.url);
  } catch (error) {
    console.error("Redirect error:", error);
    return new NextResponse("Unable to redirect this alias right now.", { status: 500 });
  }
}
