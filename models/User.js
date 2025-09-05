import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  short: {
    type: String,
    required: true,
    unique: true, // ensures "short" values are unique in MongoDB
  },
});

// Prevents model overwrite issues in dev
export default mongoose.models.User || mongoose.model("User", UserSchema);
