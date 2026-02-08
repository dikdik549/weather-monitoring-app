import City from "../models/City.js";
import WeatherLog from "../models/WeatherLog.js";
import { fetchWeatherFromAPI } from "../services/weatherService.js";
import { weatherCodeToText } from "../utils/weatherCode.js";

// ==============================
// GET CURRENT WEATHER BY CITY
// ==============================
export const getWeatherByCity = async (req, res, next) => {
  try {
    const { cityName } = req.query;

    if (!cityName) {
      return res.status(400).json({ message: "cityName is required" });
    }

    const city = await City.findOne({ name: cityName });

    if (!city) {
      return res.status(404).json({ message: "City not found in database" });
    }

    const data = await fetchWeatherFromAPI(
      city.latitude,
      city.longitude,
      city.timezone
    );

    const current = data.current;

    if (!current) {
      return res.status(500).json({
        message: "Current weather data not found from API"
      });
    }

    const weatherDescription = weatherCodeToText(current.weather_code);

    // simpan log ke database
    const weatherLog = await WeatherLog.create({
      city: city._id,
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      rain: current.rain,
      precipitation: current.precipitation,
      weatherCode: current.weather_code,
      weatherDescription: weatherDescription,
      time: current.time
    });

    res.status(200).json({
      message: "Weather fetched successfully",
      location: {
        city: city.name,
        country: city.country,
        latitude: city.latitude,
        longitude: city.longitude,
        elevation: data.elevation,
        timezone: data.timezone
      },
      currentWeather: {
        temperature: current.temperature_2m,
        apparentTemperature: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        precipitation: current.precipitation,
        rain: current.rain,
        cloudCover: current.cloud_cover,
        windSpeed: current.wind_speed_10m,
        windDirection: current.wind_direction_10m,
        weatherCode: current.weather_code,
        weatherDescription,
        updatedAt: current.time
      },
      hourlyForecast: data.hourly,
      dailyForecast: data.daily,
      savedLog: weatherLog
    });
  } catch (error) {
    next(error);
  }
};

// ==============================
// GET WEATHER HISTORY
// optional filter by cityName
// ==============================
export const getWeatherHistory = async (req, res, next) => {
  try {
    const { cityName } = req.query;

    let filter = {};

    // kalau ada query cityName, filter hanya kota tersebut
    if (cityName) {
      const city = await City.findOne({ name: cityName });

      if (!city) {
        return res.status(404).json({ message: "City not found" });
      }

      filter.city = city._id;
    }

    const logs = await WeatherLog.find(filter)
      .populate("city", "name country timezone")
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      message: "History fetched successfully",
      total: logs.length,
      logs
    });
  } catch (error) {
    next(error);
  }
};

// ==============================
// DELETE WEATHER LOG BY ID
// ==============================
export const deleteWeatherLog = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await WeatherLog.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Weather log not found" });
    }

    res.status(200).json({
      message: "Weather log deleted successfully",
      deletedLog: deleted
    });
  } catch (error) {
    next(error);
  }
};
