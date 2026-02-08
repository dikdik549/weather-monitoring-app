import City from "../models/City.js";

export const getCities = async (req, res, next) => {
  try {
    const cities = await City.find().sort({ name: 1 });
    res.status(200).json(cities);
  } catch (error) {
    next(error);
  }
};
