import mongoose from "mongoose";

let cached = globalThis.mongooseConnection;
if (!cached) cached = globalThis.mongooseConnection = { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("MONGODB_URI is not configured.");

    cached.promise = mongoose.connect(uri, { dbName: process.env.MONGODB_DB || "mydatabase" })
      .then((mongooseInstance) => mongooseInstance)
      .catch((error) => {
        cached.promise = null;
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
