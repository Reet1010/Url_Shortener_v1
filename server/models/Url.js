import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      unique: true,
      required: true,
    },
    longUrl: {
      type: String,
      required: true,
    },
    visitHistory: {
      data: [{ timestamp: { type: Date } }],
      visitCount: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true, versionKey: false },
);

const URL = mongoose.model("URL", urlSchema);

export default URL;
