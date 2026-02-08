import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import City from "../models/City.js";

const cities = [
  {
    name: "Jakarta",
    latitude: -6.200000,
    longitude: 106.816666,
    country: "Indonesia",
    timezone: "Asia/Jakarta"
  },
  {
    name: "Bandung",
    latitude: -6.914744,
    longitude: 107.609810,
    country: "Indonesia",
    timezone: "Asia/Jakarta"
  },
  {
    name: "Surabaya",
    latitude: -7.250445,
    longitude: 112.768845,
    country: "Indonesia",
    timezone: "Asia/Jakarta"
  },
  {
    name: "Makassar",
    latitude: -5.147665,
    longitude: 119.432732,
    country: "Indonesia",
    timezone: "Asia/Makassar"
  },
  {
    name: "Jayapura",
    latitude: -2.533333,
    longitude: 140.716667,
    country: "Indonesia",
    timezone: "Asia/Jayapura"
  }
];

const seedCities = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await City.deleteMany();
    console.log("Old cities removed");

    await City.insertMany(cities);
    console.log("Cities inserted successfully");

    process.exit();
  } catch (error) {
    console.error("Seeding error:", error.message);
    process.exit(1);
  }
};

seedCities();
