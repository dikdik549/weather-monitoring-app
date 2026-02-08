import { useEffect, useState } from "react";
import WeatherForm from "../components/WeatherForm";
import WeatherCard from "../components/WeatherCard";
import WeatherHistory from "../components/WeatherHistory";

import {
  fetchCities,
  fetchCurrentWeather,
  fetchWeatherHistory,
  deleteWeatherLog
} from "../api/weatherApi";

export default function Dashboard() {
  const [cities, setCities] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [history, setHistory] = useState([]);

  const loadCities = async () => {
    try {
      const data = await fetchCities();
      setCities(data);
    } catch (error) {
      console.error("Error loadCities:", error);
    }
  };

  const loadHistory = async () => {
    try {
      const data = await fetchWeatherHistory();
      setHistory(data.logs || []);
    } catch (error) {
      console.error("Error loadHistory:", error);
      setHistory([]);
    }
  };

  const handleSearch = async (cityName) => {
    try {
      const result = await fetchCurrentWeather(cityName);
      setWeatherData(result);

      await loadHistory();
    } catch (error) {
      console.error("Error handleSearch:", error);
      alert("Gagal mengambil data cuaca.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteWeatherLog(id);
      await loadHistory();
    } catch (error) {
      console.error("Error delete log:", error);
      alert("Gagal menghapus history.");
    }
  };

  useEffect(() => {
    loadCities();
    loadHistory();
  }, []);

  // Bagian return saja
return (
    <div className="container">
      <h1>🌤 Weather Monitoring</h1>
      <p className="subtitle">
        Monitoring cuaca realtime dengan desain elegan & data akurat
      </p>

      <div className="card">
        <WeatherForm cities={cities} onSearch={handleSearch} />
      </div>

      <div className="card">
        <WeatherCard weatherData={weatherData} />
      </div>

      <div className="card">
        <WeatherHistory history={history} onDelete={handleDelete} />
      </div>

      <p className="footer-text">
        Created for Weather Monitoring Project | Backend Express + MongoDB | Frontend React
      </p>
    </div>
);
}
