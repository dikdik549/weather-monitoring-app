import mongoose from "mongoose";

const citySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    country: { type: String, default: "Indonesia" },

    timezone: {
      type: String,
      default: "Asia/Jakarta"
    }
  },
  { timestamps: true }
);

const City = mongoose.model("City", citySchema);

export default City;
