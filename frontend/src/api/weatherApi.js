import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const fetchCities = async () => {
  const response = await axios.get(`${BASE_URL}/api/cities`);
  return response.data;
};

export const fetchCurrentWeather = async (cityName) => {
  const response = await axios.get(
    `${BASE_URL}/api/weather/current?cityName=${cityName}`
  );
  return response.data;
};

export const fetchWeatherHistory = async () => {
  const response = await axios.get(`${BASE_URL}/api/weather/history`);
  return response.data;
};

export const deleteWeatherLog = async (id) => {
  const response = await axios.delete(`${BASE_URL}/api/weather/history/${id}`);
  return response.data;
};
