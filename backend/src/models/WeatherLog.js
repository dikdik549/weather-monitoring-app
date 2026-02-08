import mongoose from "mongoose";

const weatherLogSchema = new mongoose.Schema(
  {
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true
    },

    temperature: Number,
    humidity: Number,

    windSpeed: Number,
    rain: Number,
    precipitation: Number,

    weatherCode: Number,
    weatherDescription: String,

    time: String
  },
  { timestamps: true }
);

const WeatherLog = mongoose.model("WeatherLog", weatherLogSchema);

export default WeatherLog;
