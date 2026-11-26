import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({
  url: { type: String, required: true, trim: true },
  short: { type: String, required: true, unique: true, trim: true },
  access: { type: String, enum: ["public", "private"], default: "public" },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "Account", default: null },
}, { timestamps: true });

// Keep the existing collection so previously created aliases remain public.
export default mongoose.models.Url || mongoose.model("Url", UrlSchema, "users");
